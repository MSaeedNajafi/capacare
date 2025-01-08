import { render, screen, fireEvent } from '@testing-library/react';
import { CheckoutModal, MODAL_CONTENT } from './index';
import '@testing-library/jest-dom';

jest.mock('@nextui-org/react', () => ({
  // @ts-ignore
  Modal: ({ children, isOpen, onClose, scrollBehavior, classNames, ...props }) => {
    return (
      <div role="dialog" aria-modal="true" data-testid="modal" {...props}>
        {/* Execute the children function if it's a function, passing onClose */}
        {typeof children === 'function' ? children(() => onClose?.()) : children}
      </div>
    );
  },
  // @ts-ignore
  ModalContent: ({ children }) => <div data-testid="modal-content">{typeof children === 'function' ? children() : children}</div>,
  // @ts-ignore
  ModalHeader: ({ children, className, ...props }) => (
    <div data-testid="modal-header" className={className} {...props}>
      {children}
    </div>
  ),
  // @ts-ignore
  ModalBody: ({ children, className, ...props }) => (
    <div data-testid="modal-body" className={className} {...props}>
      {children}
    </div>
  ),
  // @ts-ignore
  ModalFooter: ({ children, className, ...props }) => (
    <div data-testid="modal-footer" className={className} {...props}>
      {children}
    </div>
  ),
  // @ts-ignore
  Button: ({ children, ...props }) => <button {...props}>{children}</button>,
}));

// Mock Stripe components
jest.mock('@stripe/react-stripe-js', () => ({
  // @ts-ignore
  EmbeddedCheckoutProvider: ({ children }) => <div data-testid="stripe-provider">{children}</div>,
  EmbeddedCheckout: () => <div data-testid="stripe-checkout">Stripe Checkout</div>,
}));

describe('CheckoutModal', () => {
  const defaultProps = {
    isOpen: true,
    onClose: jest.fn(),
    clientSecret: 'test_secret',
    stripePromise: Promise.resolve({}),
    isLoading: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders with default texts', () => {
    render(<CheckoutModal {...defaultProps} />);

    expect(screen.getByText(MODAL_CONTENT.TEXT.DEFAULT.TITLE)).toBeInTheDocument();
    expect(screen.getByText(MODAL_CONTENT.TEXT.DEFAULT.CANCEL)).toBeInTheDocument();
  });

  test('renders with custom texts', () => {
    const customTexts = {
      title: 'Custom Title',
      cancelButton: 'Custom Cancel',
    };

    render(<CheckoutModal {...defaultProps} texts={customTexts} />);

    expect(screen.getByText(customTexts.title)).toBeInTheDocument();
    expect(screen.getByText(customTexts.cancelButton)).toBeInTheDocument();
  });

  test('shows error message when clientSecret is null', () => {
    render(<CheckoutModal {...defaultProps} clientSecret={null} />);

    expect(screen.getByText(MODAL_CONTENT.TEXT.DEFAULT.FAILED)).toBeInTheDocument();
    expect(screen.queryByTestId('stripe-provider')).not.toBeInTheDocument();
  });

  test('renders Stripe checkout when clientSecret is provided', () => {
    render(<CheckoutModal {...defaultProps} />);

    expect(screen.getByTestId('stripe-provider')).toBeInTheDocument();
    expect(screen.getByTestId('stripe-checkout')).toBeInTheDocument();
  });
});
