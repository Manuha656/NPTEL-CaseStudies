import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CommentBox from '../components/CommentBox.js';

test('renders input and Post button', () => {
  render(<CommentBox onPost={() => {}} />);

  expect(screen.getByPlaceholderText('Write a comment...')).toBeInTheDocument();
  expect(screen.getByText('Post')).toBeInTheDocument();
});

test('calls onPost with input value and clears input', () => {
  const mockPost = jest.fn();

  render(<CommentBox onPost={mockPost} />);

  const input = screen.getByPlaceholderText('Write a comment...');
  const button = screen.getByText('Post');

  fireEvent.change(input, { target: { value: 'Hello world' } });
  fireEvent.click(button);

  expect(mockPost).toHaveBeenCalledWith('Hello world');
  expect(input).toHaveValue('');
});
