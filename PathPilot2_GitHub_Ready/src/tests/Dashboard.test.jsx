import { render, screen, fireEvent } from '@testing-library/react';
import { AuthProvider } from '../context/AuthContext';
import { RoadmapProvider } from '../context/RoadmapContext';
import { ToastProvider } from '../context/ToastContext';
import Dashboard from '../pages/Dashboard';

function renderDashboard() {
  return render(
    <ToastProvider>
      <AuthProvider>
        <RoadmapProvider>
          <Dashboard />
        </RoadmapProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

describe('Dashboard Integration Flow', () => {
  test('validates empty goal submission and adds valid study goal', () => {
    renderDashboard();

    const submitBtn = screen.getByRole('button', { name: /add study goal/i });
    fireEvent.click(submitBtn);

    expect(screen.getByRole('alert')).toHaveTextContent(/at least 3 characters/i);

    const titleInput = screen.getByLabelText(/goal title/i);
    fireEvent.change(titleInput, { target: { value: 'Practice Jest Integration Tests' } });
    fireEvent.click(submitBtn);

    expect(screen.getByText('Practice Jest Integration Tests')).toBeInTheDocument();
  });
});
