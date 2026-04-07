import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { TeamWrapper } from '@/components/bracket/MatchItem/components/TeamWrapper';

import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

import { OptionStatusType } from '@/@types/custom.types';

// Mock dependencies
vi.mock('@/hooks/useSettings.hook.ts', () => ({
  useSettings: () => ({
    isMobile: false,
  }),
}));

vi.mock('@/store/redux/hooks/useMatchesStore.hook.ts', () => ({
  useMatchesStore: () => ({
    bracketSetting: {
      theme: {
        primaryColor: '#FF0000',
      },
    },
  }),
}));

vi.mock('@/utils/bracket.util.ts', () => ({
  isFinalConfMatchAndNoSelection: vi.fn(() => false),
}));

describe('TeamWrapper', () => {
  const defaultProps = {
    align: ConferenceAlignEnum.left,
    isBracketEnabled: true,
    optionStatus: 'none' as OptionStatusType,
    onClick: vi.fn(),
    variant: 'home' as const,
  };

  it('should render children correctly', () => {
    render(
      <TeamWrapper {...defaultProps}>
        <div data-testid='test-content'>Test Content</div>
      </TeamWrapper>
    );

    expect(screen.getByTestId('test-content')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should apply cursor-pointer when bracket is enabled', () => {
    render(
      <TeamWrapper {...defaultProps}>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    expect(wrapper).toHaveClass('cursor-pointer');
  });

  it('should apply cursor-not-allowed when bracket is disabled', () => {
    render(
      <TeamWrapper {...defaultProps} isBracketEnabled={false}>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    expect(wrapper).toHaveClass('cursor-not-allowed');
  });

  it('should apply rounded-tr for home variant', () => {
    render(
      <TeamWrapper {...defaultProps} variant='home'>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    expect(wrapper).toHaveClass('rounded-tr-[4px]');
  });

  it('should apply rounded-br for away variant', () => {
    render(
      <TeamWrapper {...defaultProps} variant='away'>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    expect(wrapper).toHaveClass('rounded-br-[4px]');
  });

  it('should apply bg-success for correct option status', () => {
    render(
      <TeamWrapper {...defaultProps} optionStatus='correct'>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    expect(wrapper).toHaveClass('bg-success');
    expect(wrapper).toHaveClass('text-success-content');
  });

  it('should apply bg-error for incorrect option status', () => {
    render(
      <TeamWrapper {...defaultProps} optionStatus='incorrect'>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    expect(wrapper).toHaveClass('bg-error');
  });

  it('should apply bg-error for eliminated option status', () => {
    render(
      <TeamWrapper {...defaultProps} optionStatus='eliminated'>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    expect(wrapper).toHaveClass('bg-error');
  });

  it('should apply bg-grey-50 for locked option status', () => {
    render(
      <TeamWrapper {...defaultProps} optionStatus='locked'>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    expect(wrapper).toHaveClass('bg-grey-50');
  });

  it('should apply bg-bracket-cell for none option status', () => {
    render(
      <TeamWrapper {...defaultProps} optionStatus='none'>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    expect(wrapper).toHaveClass('bg-bracket-cell');
  });

  it('should apply text-bracket-cell-content for none option status', () => {
    render(
      <TeamWrapper {...defaultProps} optionStatus='none'>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    expect(wrapper).toHaveClass('text-bracket-cell-content');
  });

  it('should apply primary color background for selection status', () => {
    render(
      <TeamWrapper {...defaultProps} optionStatus='selection'>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    expect(wrapper).toHaveStyle({
      backgroundColor: '#FF0000',
    });
  });

  it('should call onClick when clicked', () => {
    const mockOnClick = vi.fn();
    render(
      <TeamWrapper {...defaultProps} onClick={mockOnClick}>
        <div>Content</div>
      </TeamWrapper>
    );

    const wrapper = screen.getByText('Content').parentElement;
    wrapper?.click();
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });
});
