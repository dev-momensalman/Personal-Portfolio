import { useState } from 'react';
import { motion } from 'framer-motion';
import { Share2, Check } from 'lucide-react';
import { toast } from 'sonner';
import { SITE_INFO } from '../data/portfolioData';

interface ShareButtonProps {
  variant?: 'secondary' | 'compact';
  className?: string;
}

export default function ShareButton({ variant = 'secondary', className = '' }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: `${SITE_INFO.name} | ${SITE_INFO.role}`,
      text: 'Explore the portfolio, Flutter applications, and verified credentials of Momen Salman.',
      url: SITE_INFO.portfolioUrl,
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        toast.success('Portfolio shared successfully!');
        return;
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(SITE_INFO.portfolioUrl);
      setCopied(true);
      toast.success('Portfolio link copied to clipboard!');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error('Could not copy link to clipboard.');
    }
  };

  if (variant === 'compact') {
    return (
      <motion.button
        type="button"
        onClick={handleShare}
        aria-label="Share Portfolio"
        title="Share Portfolio"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className={`w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/80 hover:border-primary text-on-surface-variant hover:text-primary shadow-xs flex items-center justify-center transition-colors ${className}`}
      >
        {copied ? <Check size={18} className="text-primary" /> : <Share2 size={18} />}
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={handleShare}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`px-5 py-3 rounded-full border border-outline-variant/80 bg-surface-container-lowest hover:bg-surface-container-low hover:border-primary text-on-surface hover:text-primary font-label font-bold text-xs shadow-xs flex items-center justify-center gap-2 transition-colors ${className}`}
    >
      {copied ? <Check size={16} className="text-primary" /> : <Share2 size={16} />}
      <span>{copied ? 'Link Copied!' : 'Share Portfolio'}</span>
    </motion.button>
  );
}
