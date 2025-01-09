import { render } from '@testing-library/react';
import { DonorboxForm, NLDonorboxForm, InternationalDonorboxForm } from './donorbox-form';

// Mock window methods and properties
const mockAddEventListener = jest.fn();
const mockRemoveEventListener = jest.fn();
const originalWindow = { ...window };

describe('DonorboxForm', () => {
  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();

    // Mock window methods
    window.addEventListener = mockAddEventListener;
    window.removeEventListener = mockRemoveEventListener;

    // Mock innerWidth
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    });
  });

  afterEach(() => {
    // Restore window methods
    window.addEventListener = originalWindow.addEventListener;
    window.removeEventListener = originalWindow.removeEventListener;

    // Clean up any remaining scripts
    document.getElementsByTagName('head')[0].innerHTML = '';
  });

  it('renders without crashing', () => {
    const { container } = render(<DonorboxForm formUrl="https://test.com" />);
    expect(container).toBeTruthy();
  });

  it('injects Donorbox script on mount', () => {
    render(<DonorboxForm formUrl="https://test.com" />);

    const scripts = document.getElementsByTagName('script');
    const donorboxScript = Array.from(scripts).find((script) => script.src === 'https://donorbox.org/widget.js');

    expect(donorboxScript).toBeTruthy();
    expect(donorboxScript?.getAttribute('paypalExpress')).toBe('false');
  });

  it('removes Donorbox script on unmount', () => {
    const { unmount } = render(<DonorboxForm formUrl="https://test.com" />);

    unmount();

    const scripts = document.getElementsByTagName('script');
    const donorboxScript = Array.from(scripts).find((script) => script.src === 'https://donorbox.org/widget.js');

    expect(donorboxScript).toBeFalsy();
  });

  it('adds resize listener on mount and removes it on unmount', () => {
    const { unmount } = render(<DonorboxForm formUrl="https://test.com" />);

    expect(mockAddEventListener).toHaveBeenCalledWith('resize', expect.any(Function));

    unmount();

    expect(mockRemoveEventListener).toHaveBeenCalledWith('resize', expect.any(Function));
  });

  it('updates iframe dimensions for mobile view', () => {
    // Set mobile viewport
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 500,
    });

    const { container } = render(<DonorboxForm formUrl="https://test.com" />);
    const iframe = container.querySelector('iframe');

    expect(iframe?.height).toBe('800px');
    expect(iframe?.style.minWidth).toBe('100%');
    expect(iframe?.style.width).toBe('100%');
  });

  it('updates iframe dimensions for desktop view', () => {
    // Set desktop viewport
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    });

    const { container } = render(<DonorboxForm formUrl="https://test.com" />);
    const iframe = container.querySelector('iframe');

    expect(iframe?.height).toBe('600px');
    expect(iframe?.style.minWidth).toBe('500px');
    expect(iframe?.style.width).toBe('500px');
  });
});

describe('Preset DonorboxForms', () => {
  it('renders NLDonorboxForm with correct URL', () => {
    const { container } = render(<NLDonorboxForm />);
    const iframe = container.querySelector('iframe');
    expect(iframe?.src).toContain('test_capacare');
  });

  it('renders InternationalDonorboxForm with correct URL', () => {
    const { container } = render(<InternationalDonorboxForm />);
    const iframe = container.querySelector('iframe');
    expect(iframe?.src).toContain('test_capacare_international');
  });
});
