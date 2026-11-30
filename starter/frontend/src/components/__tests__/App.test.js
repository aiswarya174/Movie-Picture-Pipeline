import React from 'react';
import { render, screen } from '@testing-library/react';
import axios from 'axios';
import App from '../../App';

jest.mock('axios', () => ({ get: jest.fn() }));

test('renders Movie List heading', () => {
  axios.get.mockResolvedValue({
    data: {
      movies: [
        { id: 1, title: 'Movie 1' },
        { id: 2, title: 'Movie 2' },
      ],
    },
  });

  render(<App />);

  const heading = screen.getByText('Movie List');
  expect(heading).toBeInTheDocument();
});
