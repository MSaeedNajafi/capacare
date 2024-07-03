import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { Logo } from './index';
import { useRouter } from 'next/navigation';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    return <img {...props} />;
  },
}));

describe('Logo Component', () => {
  const source = '/static/capacare_logo_footer.png';
  it('renders the logo image', () => {
    render(<Logo src={source} width={150} height={150} />);

    const logoImage = screen.getByAltText('capacare logo image');
    expect(logoImage).toBeInTheDocument();
    expect(logoImage).toHaveAttribute('src', source);
    expect(logoImage).toHaveAttribute('width', '150');
    expect(logoImage).toHaveAttribute('height', '150');
  });

  it('redirects to the home page when clicked', () => {
    const mockPush = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });

    render(<Logo src={source} width={150} height={150} />);

    const logoContainer = screen.getByAltText('capacare logo image').closest('div');
    fireEvent.click(logoContainer!);

    expect(mockPush).toHaveBeenCalledWith('/');
  });
});
