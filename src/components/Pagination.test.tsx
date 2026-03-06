import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from './Pagination';

test('hides pagination when total pages is 1', () => {
  const { container } = render(
    <Pagination currentPage={1} totalPages={1} onPageChange={() => undefined} />
  );

  expect(container).toBeEmptyDOMElement();
});

test('renders page buttons and highlights current page', () => {
  render(<Pagination currentPage={2} totalPages={4} onPageChange={() => undefined} />);

  expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '2' })).toHaveClass('active-page');
  expect(screen.getByRole('button', { name: '4' })).toBeInTheDocument();
});

test('calls onPageChange on page click', async () => {
  const user = userEvent.setup();
  const onPageChange = vi.fn();

  render(<Pagination currentPage={1} totalPages={3} onPageChange={onPageChange} />);

  await user.click(screen.getByRole('button', { name: '3' }));

  expect(onPageChange).toHaveBeenCalledWith(3);
});
