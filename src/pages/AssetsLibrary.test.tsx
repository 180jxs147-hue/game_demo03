import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import AssetsLibrary from '@/pages/AssetsLibrary';

describe('AssetsLibrary', () => {
  it('renders the asset archive and download buttons', () => {
    render(
      <MemoryRouter>
        <AssetsLibrary />
      </MemoryRouter>,
    );

    expect(screen.getByText('素材库')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: '保存到本地' }).length).toBeGreaterThan(0);
  });
});
