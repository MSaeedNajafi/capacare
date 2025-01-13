import { render, fireEvent, act } from '@testing-library/react';
import { Header } from './index';
import * as breakpointUtils from '@/lib/utils/get-break-point/get-break-point';

// Mock useRouter
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
    };
  },
  usePathname() {
    return '/';
  },
}));

jest.mock('@/lib/utils/get-break-point/get-break-point', () => ({
  getBreakpoint: jest.fn(),
}));

describe('Header', () => {
  const mockNavItems = [
    {
      label: 'Home',
      url: '/',
      isEnabled: true,
      children: [{ label: 'SubHome', url: '/sub-home', isEnabled: true }],
    },
    {
      label: 'About',
      url: '/about',
      isEnabled: true,
    },
  ];

  beforeEach(() => {
    // Reset window size to mobile
    global.innerWidth = 375;
    jest.mocked(breakpointUtils.getBreakpoint).mockReturnValue(768);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    const { container } = render(<Header navItems={mockNavItems} />);
    expect(container).toBeInTheDocument();
  });

  it('applies custom className when provided', () => {
    const { container } = render(<Header className="custom-class" navItems={mockNavItems} />);
    expect(container.firstChild).toHaveClass('custom-class');
  });
});
