import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';

import { DesktopButtonsBlock } from './DesktopButtonsBlock';
import { MobileButtonsBlock } from './MobileButtonsBlock';

interface DiagramInteractionButtonsProps {
  variant: 'desktop' | 'mobile';
}
const DiagramInteractionButtons = ({
  variant,
}: DiagramInteractionButtonsProps) => {
  const { isBracketEnabled } = useMatchesStore();

  if (!isBracketEnabled) return null;

  return (
    <div className='relative'>
      {variant === 'desktop' ? <DesktopButtonsBlock /> : <MobileButtonsBlock />}
    </div>
  );
};

export default DiagramInteractionButtons;
