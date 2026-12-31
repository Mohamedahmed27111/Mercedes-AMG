import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { navItems } from './data';

const emailField = () => screen.getByLabelText('Email address');
const subscribe = () => fireEvent.click(screen.getByRole('button', { name: 'Subscribe' }));
const menuButton = () => screen.getByRole('button', { name: 'Toggle navigation menu' });

test('every navigation link has a section to go to', () => {
  const { container } = render(<App />);

  navItems.forEach((item) => expect(container.querySelector(`section${item.href}`)).not.toBeNull());
});

test('the sign-up form rejects a bad address', () => {
  render(<App />);

  fireEvent.change(emailField(), { target: { value: 'nobody@' } });
  subscribe();

  expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
  expect(emailField()).toHaveAttribute('aria-invalid', 'true');
});

test('the sign-up form says it is a demo and saves nothing', () => {
  render(<App />);

  fireEvent.change(emailField(), { target: { value: 'fan@example.com' } });
  subscribe();

  expect(screen.getByRole('status')).toHaveTextContent('nothing was sent or saved');
});

test('the closed mobile menu cannot be reached, and Escape closes an open one', () => {
  const { container } = render(<App />);
  const menu = container.querySelector('#mobile-menu');
  expect(menu).toHaveAttribute('inert');

  fireEvent.click(menuButton());
  expect(menu).not.toHaveAttribute('inert');
  expect(document.body.style.overflow).toBe('hidden');

  fireEvent.keyDown(window, { key: 'Escape' });
  expect(menu).toHaveAttribute('inert');
  expect(document.body.style.overflow).toBe('');
});
