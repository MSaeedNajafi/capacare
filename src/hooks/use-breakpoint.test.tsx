import { renderHook, act } from '@testing-library/react';
import { useBreakpoint } from './use-breakpoint';
import { getBreakpoint } from '@/lib/utils/get-break-point/get-break-point';

// Mock the getBreakpoint utility
jest.mock('@/lib/utils/get-break-point/get-break-point', () => ({
  getBreakpoint: jest.fn(),
}));

describe('useBreakpoint', () => {
  let originalInnerWidth: number;

  beforeEach(() => {
    originalInnerWidth = window.innerWidth;
    // Mock getBreakpoint to return 768 (typical md breakpoint)
    (getBreakpoint as jest.Mock).mockReturnValue(768);
  });

  afterEach(() => {
    // Cleanup
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      value: originalInnerWidth,
    });
    jest.clearAllMocks();
  });

  it('should return true when window width is below breakpoint', () => {
    // Set window width to 600px (below md breakpoint)
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      value: 600,
    });

    const { result } = renderHook(() => useBreakpoint('md'));
    expect(result.current).toBe(true);
  });

  it('should return false when window width is above breakpoint', () => {
    // Set window width to 1024px (above md breakpoint)
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      value: 1024,
    });

    const { result } = renderHook(() => useBreakpoint('md'));
    expect(result.current).toBe(false);
  });

  it('should update on window resize', () => {
    // Start with width above breakpoint
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      value: 1024,
    });

    const { result } = renderHook(() => useBreakpoint('md'));
    expect(result.current).toBe(false);

    // Simulate resize to below breakpoint
    act(() => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        value: 600,
      });
      window.dispatchEvent(new Event('resize'));
    });

    expect(result.current).toBe(true);
  });

  it('should cleanup resize listener on unmount', () => {
    const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
    const { unmount } = renderHook(() => useBreakpoint('md'));

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function));
  });
});
