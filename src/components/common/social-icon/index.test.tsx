import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { SocialIcon } from './index';
import { FiFacebook, FiMapPin } from 'react-icons/fi';

describe('SocialIcon Component', () => {
  it('renders the icon with a link when redirectUrl is provided', () => {
    const redirectUrl = 'https://example.com/facebook';
    render(<SocialIcon redirectUrl={redirectUrl} size={20} Icon={FiFacebook} />);

    const linkElement = screen.getByRole('link');
    expect(linkElement).toBeInTheDocument();
    expect(linkElement.tagName).toBe('A');
    expect(linkElement).toHaveAttribute('href', redirectUrl);

    const iconElement = screen.getByTestId('social-icon');
    expect(iconElement).toBeInTheDocument();
    expect(iconElement.tagName).toBe('svg');
    expect(linkElement).toContainElement(iconElement);
  });

  it('renders the icon without a link when redirectUrl is not provided', () => {
    render(<SocialIcon size={20} Icon={FiMapPin} />);

    const divElement = screen.getByTestId('social-icon-wrapper');
    expect(divElement).toBeInTheDocument();
    expect(divElement.tagName).toBe('DIV');

    const iconElement = screen.getByTestId('social-icon');
    expect(iconElement).toBeInTheDocument();
    expect(iconElement.closest('a')).toBeNull();

    expect(iconElement).toBeInTheDocument();
    expect(iconElement.tagName).toBe('svg');
  });
});
