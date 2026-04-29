import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CandidateRanking from './CandidateRanking';
import { BrowserRouter } from 'react-router-dom';

const mockCandidates = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    resumeUrl: '',
    matchScore: 85,
    skills: ['React', 'TypeScript'],
    experience: 5,
    education: 'BS CS',
    isFavorite: false,
    status: 'New' as any,
    biasMetrics: { gender: 10, ethnicity: 15, age: 20, overall: 15 }
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    resumeUrl: '',
    matchScore: 92,
    skills: ['Node', 'Python'],
    experience: 8,
    education: 'MS CS',
    isFavorite: true,
    status: 'Interviewing' as any,
    biasMetrics: { gender: 5, ethnicity: 5, age: 5, overall: 5 }
  }
];

// Mock URL.createObjectURL
global.URL.createObjectURL = vi.fn();

describe('CandidateRanking', () => {
  it('renders candidates and allows toggling favorites', () => {
    const onUpdateCandidate = vi.fn();
    render(
      <BrowserRouter>
        <CandidateRanking candidates={mockCandidates} onUpdateCandidate={onUpdateCandidate} />
      </BrowserRouter>
    );

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();

    // The first button in the card should be the star toggle for the first candidate
    const toggleFavButtons = screen.getAllByRole('button').filter(btn => btn.innerHTML.includes('lucide-star'));
    expect(toggleFavButtons.length).toBe(2);

    fireEvent.click(toggleFavButtons[0]);
    expect(onUpdateCandidate).toHaveBeenCalledWith('2', { isFavorite: false }); // Note: candidates are sorted by matchScore desc by default! So Jane is first.

    // Check Jane (index 0)
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
  });

  it('filters by shortlisted only', () => {
    const onUpdateCandidate = vi.fn();
    render(
      <BrowserRouter>
        <CandidateRanking candidates={mockCandidates} onUpdateCandidate={onUpdateCandidate} />
      </BrowserRouter>
    );

    // Open filter popover/accordion
    fireEvent.click(screen.getByText(/Filter/i));

    // Check the "Show Shortlisted Only" toggle
    const toggle = screen.getByRole('switch', { name: /Show Shortlisted Only/i });
    fireEvent.click(toggle);

    // Only Jane should be visible
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
  });

  it('triggers export CSV without error', () => {
    const onUpdateCandidate = vi.fn();
    render(
      <BrowserRouter>
        <CandidateRanking candidates={mockCandidates} onUpdateCandidate={onUpdateCandidate} />
      </BrowserRouter>
    );

    const exportBtn = screen.getByRole('button', { name: /Export CSV/i });
    fireEvent.click(exportBtn);

    // Verification is just that it doesn't crash and calls createObjectURL
    expect(global.URL.createObjectURL).toHaveBeenCalled();
  });
});
