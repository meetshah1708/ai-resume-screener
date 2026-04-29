import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Dashboard from './Dashboard';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from "@/components/ui/toaster";

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // Deprecated
    removeListener: vi.fn(), // Deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock ResizeObserver
class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.ResizeObserver = ResizeObserver;

const renderDashboard = () => {
  return render(
    <BrowserRouter>
      <Dashboard />
      <Toaster />
    </BrowserRouter>
  );
};

describe('Dashboard updates', () => {
  it('renders correctly', () => {
    renderDashboard();
    expect(screen.getByText('AI Resume Screening Dashboard')).toBeInTheDocument();
  });
});
