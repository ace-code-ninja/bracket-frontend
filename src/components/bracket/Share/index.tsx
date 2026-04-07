import { CopyIcon } from 'lucide-react';

import { Button } from '@/components/ui/button.tsx';
import { useToast } from '@/components/ui/use-toast.ts';

export const Share = () => {
  const { toast } = useToast();

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);

      toast({
        title: 'Link copied to clipboard',
        variant: 'success',
      });
    } catch (error) {
      console.error('Failed to copy URL:', error);
    }
  };

  return (
    <div className='flex items-center space-x-2'>
      <Button
        variant='primary'
        className='w-full gap-2'
        onClick={handleCopyLink}
      >
        <span>Copy Link</span>
        <CopyIcon className='h-4 w-4' />
      </Button>
    </div>
  );
};
