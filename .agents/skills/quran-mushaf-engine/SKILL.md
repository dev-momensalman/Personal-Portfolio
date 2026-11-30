---
name: quran-mushaf-engine
description: Complete engineering guide and architectural standard for building Quran, Tafsir, and Mushaf applications. Covers Uthmanic font rendering (King Fahd Complex Hafs), 604-page Medina Mushaf layout, offline SQLite/JSON Quran schemas, Tafsir databases, search normalization algorithms, audio recitation synchronization, and Quran.com API v4 integration.
---

# Quran, Tafsir & Mushaf Engine (`quran-mushaf-engine`)

Architectural standard, data models, typography rules, and implementation patterns for building world-class Holy Quran applications across Flutter, Web (React/Next.js), and mobile platforms.

---

## 1. Domain Data Models & Structure

### The Quranic Hierarchy
- **Surahs**: 114 Surahs (Surah number 1 to 114, Meccan vs Medinan).
- **Ayahs**: 6,236 Ayahs (exclusive of standalone Bismillahs in 112 Surahs).
- **Pages (المصحف الشريف)**: 604 pages (Standard Medina Mushaf printed by King Fahd Complex).
  - 15 lines per standard page.
  - Every page begins at the start of an Ayah and ends at the finish of an Ayah.
- **Juz**: 30 parts.
- **Hizb**: 60 quarters.
- **Rub' el Hizb**: 240 sub-quarters.
- **Sajdahs**: 15 recognized prostrations (obligatory vs recommended by juristic schools).

### Multi-Layer Text Representation
Always maintain 3 distinct text layers in your database/state:
1. **`text_uthmani`**: Fully diacritized text in Uthmanic script for recitation (الرسم العثماني المعتمد).
2. **`text_imlaei_clean`**: Normalized, non-diacritized Arabic text for fast indexing and search (نص إملائي مجرد من التشكيل).
3. **`glyphs / code_points`**: Glyphs mapped to King Fahd Complex font per-page files (`QCF_P001.ttf` ... `QCF_P604.ttf`) when rendering exact 1:1 Medina page clones.

---

## 2. Mushaf Rendering Architectures

### Architecture A: The Authentic 604-Page Medina Mushaf (صفحات مصحف المدينة)
- **Use case**: Traditional recitation, memorization (Hifz), and replicating the exact paper mushaf experience.
- **Fonts**: King Fahd Glorious Quran Printing Complex (مجمع الملك فهد لطباعة المصحف الشريف):
  - **Version 2 (Uthmanic Hafs v2)** or **Version 1 (QCF per-page font family)**.
- **Page Layout Rules**:
  - Exactly 15 lines per page.
  - Symmetrical margins (Outer margin wider than inner margin to accommodate book binding/page curl).
  - Header displays: Current Surah Name, Juz number, and Page Number.
  - Line justification: Use Arabic kashida (تطويل) to align text flush on both margins with zero jagged ragged edges.

### Architecture B: Continuous Flow / Ayah-by-Ayah (عرض الآيات المتتالي)
- **Use case**: Mobile reading, adjustable font size, night mode, bookmarks, and line-by-line Tafsir.
- **Ayah End Symbol**:
  - Always render the Ayah end glyph (علامة نهاية الآية ۝) with the Ayah number placed inside or directly adjacent.
  - In Unicode: `\u06DD` (Arabic End of Ayah) or custom SVG/font glyph.

---

## 3. Offline Tafsir & Translations Subsystem

To ensure the app works in mosques or off-grid without internet:
- Bundle a local SQLite (`quran.db`) or high-performance compressed JSON dataset.
- **Recommended Free & Authentic Tafsirs**:
  - **التفسير الميسر (Al-Tafsir Al-Muyassar)**: Concisely annotated, ideal for mobile popup bottom sheets.
  - **تفسير السعدي (Taysir Al-Karim Al-Rahman)**: Clear, spiritual, highly recommended for everyday readers.
  - **تفسير ابن كثير (Ibn Kathir)**: Authoritative, comprehensive historical Tafsir.
  - **تفسير الجلالين (Al-Jalalayn)**: Classical compact commentary.

### Database Schema Pattern
```sql
CREATE TABLE ayahs (
    id INTEGER PRIMARY KEY,        -- 1 to 6236
    surah_number INTEGER NOT NULL, -- 1 to 114
    ayah_number INTEGER NOT NULL,  -- Ayah inside the surah
    page INTEGER NOT NULL,         -- 1 to 604
    juz INTEGER NOT NULL,          -- 1 to 30
    hizb INTEGER NOT NULL,         -- 1 to 60
    text_uthmani TEXT NOT NULL,
    text_clean TEXT NOT NULL
);

CREATE TABLE tafsir_muyassar (
    ayah_id INTEGER PRIMARY KEY,
    text TEXT NOT NULL,
    FOREIGN KEY(ayah_id) REFERENCES ayahs(id)
);
```

---

## 4. Quran Search Engine & Normalization Algorithm

Never search Quranic text with basic `String.contains()` directly on Uthmanic text. Users type without tashkeel and often mix up letter forms.

### Normalization Pipeline:
1. **Remove all Diacritics (إزالة حركات التشكيل)**:
   - Fatha, Damma, Kasra, Sukun, Tanween, Shaddah, Tatweel/Kashida (`\u064B` to `\u0652`, `\u0640`).
2. **Normalize Alef Forms**:
   - `أ`, `إ`, `آ`, `ٱ` -> `ا`
3. **Normalize Yaa / Alef Maksura**:
   - `ى` -> `ي` (or normalize both to a unified canonical letter).
4. **Normalize Taa Marbuta / Haa**:
   - `ة` -> `ه`
5. **Normalize Hamzah Forms**:
   - `ؤ`, `ئ`, `ء` -> normalized canonical representations.

### Example Search Routine:
```typescript
export function normalizeArabicText(text: string): string {
  return text
    // Remove diacritics & kashida
    .replace(/[\u064B-\u0652\u0640\u0670\u06D6-\u06ED]/g, '')
    // Normalize Alefs
    .replace(/[إأآٱ]/g, 'ا')
    // Normalize Yaa
    .replace(/ى/g, 'ي')
    // Normalize Taa Marbuta
    .replace(/ة/g, 'ه');
}
```

---

## 5. Audio Recitation & Ayah Tracking (مزامنة التلاوة)

To highlight the current Ayah and automatically turn pages as the Sheikh recites:
- **Audio CDN Sources**:
  - `https://everyayah.com/data/` (Pre-segmented Ayah-by-Ayah MP3s: `001001.mp3` for Surah 1, Ayah 1).
  - `https://api.quran.com/api/v4/chapter_recitations/{reciter_id}/{chapter_number}`
- **Continuous Surah Tracking (Segment Timestamps)**:
  - If streaming an entire Surah audio file, consume segment timestamps:
  ```json
  {
    "ayah_number": 1,
    "timestamp_from": 0,
    "timestamp_to": 4500
  }
  ```
  - Highlight the active Ayah with a subtle warm background tint (`rgba(0, 180, 216, 0.15)` or gold `rgba(212, 175, 55, 0.2)`).

---

## 6. Authoritative Open APIs & Packages

- **APIs**:
  - **Quran.com API v4**: `https://api.quran.com/api/v4/` (The global gold standard API).
  - **Al-Quran Cloud**: `https://api.alquran.cloud/v1/`
- **Flutter Libraries**:
  - `quran`: Instant access to text, audio URLs, and metadata.
  - `just_audio` / `audio_service`: Professional background playback and lock-screen controls.
  - `sqflite`: Embedded local SQLite for offline Quran & Tafsirs.
- **King Fahd Font Repository**:
  - `https://fonts.qurancomplex.gov.sa/`
