'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';

interface ShareButtonProps {
  buildId: string;
}

export default function ShareButton({ buildId }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = `${window.location.origin}/build/${buildId}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button variant="secondary" onClick={handleCopy}>
      {copied ? 'Link Copied!' : 'Share'}
    </Button>
  );
}
