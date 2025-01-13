/**
 * ScrollIndicator Component
 *
 * A React component that displays a bouncing down arrow indicator when the page
 * is scrollable. The indicator automatically hides when the user approaches the
 * bottom of the page or when the page becomes non-scrollable.
 *
 * Features:
 * - Shows/hides based on page scrollability
 * - Smooth fade transitions
 * - Responsive (hidden on mobile)
 * - Automatically removes from DOM when hidden
 * - Handles window resize events
 *
 * @component
 */

import { render, act, fireEvent } from '@testing-library/react';
import { ScrollIndicator } from './index';
import '@testing-library/jest-dom';

describe('ScrollIndicator', () => {
  const mockWindowHeight = (height: number) => {
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: height,
    });
  };

  const mockDocumentHeight = (height: number) => {
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      value: height,
    });
  };

  const mockScrollPosition = (position: number) => {
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: position,
    });
  };

  beforeEach(() => {
    mockWindowHeight(800);
    mockDocumentHeight(2000);
    mockScrollPosition(0);
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test('renders when page is scrollable', () => {
    const { container } = render(<ScrollIndicator />);
    expect(container.firstChild).toBeVisible();
    expect(container.firstChild).toHaveClass('opacity-100');
  });

  test('hides when close to bottom of page', () => {
    const { container } = render(<ScrollIndicator />);

    act(() => {
      mockScrollPosition(1900);
      fireEvent.scroll(window);
    });

    expect(container.firstChild).toHaveClass('opacity-0');
  });

  test('removes from DOM after transition', () => {
    const { container } = render(<ScrollIndicator />);

    act(() => {
      mockScrollPosition(1900);
      fireEvent.scroll(window);
    });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(container.firstChild).toBeNull();
  });

  test('shows when window is resized to be scrollable', () => {
    const { container } = render(<ScrollIndicator />);

    act(() => {
      mockDocumentHeight(700);
      fireEvent.resize(window);
    });

    expect(container.firstChild).toHaveClass('opacity-0');

    act(() => {
      mockDocumentHeight(2000);
      fireEvent.resize(window);
    });

    expect(container.firstChild).toHaveClass('opacity-100');
  });

  test('cleans up event listeners on unmount', () => {
    const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
    const { unmount } = render(<ScrollIndicator />);

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function));
  });
});
