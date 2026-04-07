import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { renderHook, act } from '@testing-library/react';

import {
  ColorModeProvider,
  useColorMode,
  useColorModeValue,
  ColorModeIcon,
  ColorModeButton,
  LightMode,
  DarkMode,
} from '@/components/ui/color-mode';

// Mock next-themes
const mockSetTheme = vi.fn();
const mockUseTheme = vi.fn(() => ({
  resolvedTheme: 'light',
  setTheme: mockSetTheme,
}));

vi.mock('next-themes', () => ({
  ThemeProvider: ({ children }: any) => <div data-testid="theme-provider">{children}</div>,
  useTheme: () => mockUseTheme(),
}));

// Mock Chakra UI components
vi.mock('@chakra-ui/react', () => ({
  ClientOnly: ({ children, fallback }: any) => children || fallback,
  IconButton: ({ children, onClick, ...props }: any) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  ),
  Skeleton: ({ boxSize }: any) => <div data-testid="skeleton" data-box-size={boxSize} />,
  Span: ({ children, className, ...props }: any) => (
    <span className={className} {...props}>
      {children}
    </span>
  ),
}));

// Mock react-icons
vi.mock('react-icons/lu', () => ({
  LuMoon: () => <span data-testid="moon-icon">Moon</span>,
  LuSun: () => <span data-testid="sun-icon">Sun</span>,
}));

describe('color-mode', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseTheme.mockReturnValue({
      resolvedTheme: 'light',
      setTheme: mockSetTheme,
    });
  });

  describe('ColorModeProvider', () => {
    it('should render ThemeProvider with correct props', () => {
      render(
        <ColorModeProvider>
          <div>Test Content</div>
        </ColorModeProvider>
      );

      expect(screen.getByTestId('theme-provider')).toBeInTheDocument();
      expect(screen.getByText('Test Content')).toBeInTheDocument();
    });
  });

  describe('useColorMode', () => {
    it('should return light color mode', () => {
      const { result } = renderHook(() => useColorMode());

      expect(result.current.colorMode).toBe('light');
    });

    it('should return dark color mode', () => {
      mockUseTheme.mockReturnValue({
        resolvedTheme: 'dark',
        setTheme: mockSetTheme,
      });

      const { result } = renderHook(() => useColorMode());

      expect(result.current.colorMode).toBe('dark');
    });

    it('should provide setColorMode function', () => {
      const { result } = renderHook(() => useColorMode());

      act(() => {
        result.current.setColorMode('dark');
      });

      expect(mockSetTheme).toHaveBeenCalledWith('dark');
    });

    it('should toggle from light to dark', () => {
      mockUseTheme.mockReturnValue({
        resolvedTheme: 'light',
        setTheme: mockSetTheme,
      });

      const { result } = renderHook(() => useColorMode());

      act(() => {
        result.current.toggleColorMode();
      });

      expect(mockSetTheme).toHaveBeenCalledWith('dark');
    });

    it('should toggle from dark to light', () => {
      mockUseTheme.mockReturnValue({
        resolvedTheme: 'dark',
        setTheme: mockSetTheme,
      });

      const { result } = renderHook(() => useColorMode());

      act(() => {
        result.current.toggleColorMode();
      });

      expect(mockSetTheme).toHaveBeenCalledWith('light');
    });
  });

  describe('useColorModeValue', () => {
    it('should return light value when in light mode', () => {
      mockUseTheme.mockReturnValue({
        resolvedTheme: 'light',
        setTheme: mockSetTheme,
      });

      const { result } = renderHook(() => useColorModeValue('lightValue', 'darkValue'));

      expect(result.current).toBe('lightValue');
    });

    it('should return dark value when in dark mode', () => {
      mockUseTheme.mockReturnValue({
        resolvedTheme: 'dark',
        setTheme: mockSetTheme,
      });

      const { result } = renderHook(() => useColorModeValue('lightValue', 'darkValue'));

      expect(result.current).toBe('darkValue');
    });

    it('should work with different types', () => {
      mockUseTheme.mockReturnValue({
        resolvedTheme: 'light',
        setTheme: mockSetTheme,
      });

      const { result } = renderHook(() => useColorModeValue(100, 200));

      expect(result.current).toBe(100);
    });
  });

  describe('ColorModeIcon', () => {
    it('should render sun icon in light mode', () => {
      mockUseTheme.mockReturnValue({
        resolvedTheme: 'light',
        setTheme: mockSetTheme,
      });

      render(<ColorModeIcon />);

      expect(screen.getByTestId('sun-icon')).toBeInTheDocument();
      expect(screen.queryByTestId('moon-icon')).not.toBeInTheDocument();
    });

    it('should render moon icon in dark mode', () => {
      mockUseTheme.mockReturnValue({
        resolvedTheme: 'dark',
        setTheme: mockSetTheme,
      });

      render(<ColorModeIcon />);

      expect(screen.getByTestId('moon-icon')).toBeInTheDocument();
      expect(screen.queryByTestId('sun-icon')).not.toBeInTheDocument();
    });
  });

  describe('ColorModeButton', () => {
    it('should render button with icon', () => {
      render(<ColorModeButton />);

      const button = screen.getByRole('button', { name: /toggle color mode/i });
      expect(button).toBeInTheDocument();
      expect(screen.getByTestId('sun-icon')).toBeInTheDocument();
    });

    it('should toggle color mode on click', () => {
      mockUseTheme.mockReturnValue({
        resolvedTheme: 'light',
        setTheme: mockSetTheme,
      });

      render(<ColorModeButton />);

      const button = screen.getByRole('button', { name: /toggle color mode/i });
      fireEvent.click(button);

      expect(mockSetTheme).toHaveBeenCalledWith('dark');
    });

    it('should accept additional props', () => {
      render(<ColorModeButton data-testid="custom-button" />);

      const button = screen.getByTestId('custom-button');
      expect(button).toBeInTheDocument();
    });

    it('should have correct aria-label', () => {
      render(<ColorModeButton />);

      expect(screen.getByLabelText('Toggle color mode')).toBeInTheDocument();
    });
  });

  describe('LightMode', () => {
    it('should render with light theme classes', () => {
      render(<LightMode>Light Content</LightMode>);

      const span = screen.getByText('Light Content');
      expect(span).toHaveClass('chakra-theme light');
    });

    it('should accept additional props', () => {
      render(
        <LightMode data-testid="light-mode">Light Content</LightMode>
      );

      expect(screen.getByTestId('light-mode')).toBeInTheDocument();
    });

    it('should have correct color scheme', () => {
      const { container } = render(<LightMode>Content</LightMode>);

      const span = container.querySelector('span');
      expect(span).toHaveAttribute('colorScheme', 'light');
    });
  });

  describe('DarkMode', () => {
    it('should render with dark theme classes', () => {
      render(<DarkMode>Dark Content</DarkMode>);

      const span = screen.getByText('Dark Content');
      expect(span).toHaveClass('chakra-theme dark');
    });

    it('should accept additional props', () => {
      render(
        <DarkMode data-testid="dark-mode">Dark Content</DarkMode>
      );

      expect(screen.getByTestId('dark-mode')).toBeInTheDocument();
    });

    it('should have correct color scheme', () => {
      const { container } = render(<DarkMode>Content</DarkMode>);

      const span = container.querySelector('span');
      expect(span).toHaveAttribute('colorScheme', 'dark');
    });
  });
});
