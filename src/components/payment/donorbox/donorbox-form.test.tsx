import { render } from '@testing-library/react';
import { DonorboxForm } from './donorbox-form';

const DONORBOX_SCRIPT_URL = 'https://donorbox.org/widget.js';

describe('DonorboxForm', () => {
  const mockAddEventListener = jest.fn();
  const mockRemoveEventListener = jest.fn();
  const originalWindow = { ...window };

  beforeEach(() => {
    jest.clearAllMocks();
    window.addEventListener = mockAddEventListener;
    window.removeEventListener = mockRemoveEventListener;
  });

  afterEach(() => {
    window.addEventListener = originalWindow.addEventListener;
    window.removeEventListener = originalWindow.removeEventListener;
    document.getElementsByTagName('head')[0].innerHTML = '';
  });

  it('renders the donation form iframe with correct URL parameters', () => {
    const formUrl = 'https://test.com';
    const { container } = render(<DonorboxForm formUrl={formUrl} />);

    const iframe = container.querySelector('iframe');
    expect(iframe).toBeInTheDocument();
    expect(iframe?.src).toMatch(/https:\/\/test\.com\/?(\?|&)default_interval=o&show_content=true/);
    expect(iframe?.getAttribute('allow')).toBe('payment');
  });

  it('injects and removes Donorbox script appropriately', () => {
    const { unmount } = render(<DonorboxForm formUrl="https://test.com" />);

    const injectedScript = document.querySelector(`script[src="${DONORBOX_SCRIPT_URL}"]`);
    expect(injectedScript).toBeInTheDocument();
    expect(injectedScript?.getAttribute('paypalExpress')).toBe('false');

    unmount();
    expect(document.querySelector(`script[src="${DONORBOX_SCRIPT_URL}"]`)).not.toBeInTheDocument();
  });

  it('handles window resize events', () => {
    const { unmount } = render(<DonorboxForm formUrl="https://test.com" />);

    expect(mockAddEventListener).toHaveBeenCalledWith('resize', expect.any(Function));

    unmount();
    expect(mockRemoveEventListener).toHaveBeenCalledWith('resize', expect.any(Function));
  });

  it('applies mobile styles when viewport width < 768px', () => {
    // Mock mobile viewport
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 767,
    });

    const { container } = render(<DonorboxForm formUrl="https://test.com" />);

    const iframe = container.querySelector('iframe');
    expect(iframe).toHaveAttribute('height', '800px');
    expect(iframe?.style.minWidth).toBe('100%');
    expect(iframe?.style.width).toBe('100%');
  });

  it('applies desktop styles when viewport width >= 768px', () => {
    // Mock desktop viewport
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 768,
    });

    const { container } = render(<DonorboxForm formUrl="https://test.com" />);

    const iframe = container.querySelector('iframe');
    expect(iframe).toHaveAttribute('height', '600px');
    expect(iframe?.style.minWidth).toBe('500px');
    expect(iframe?.style.width).toBe('500px');
  });
});
