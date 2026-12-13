import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { LandingPage } from './LandingPage'
import { RootEntry } from './RootEntry'
import { renderWithProviders } from '../../test/render'

describe('LandingPage', () => {
  it('renders the public hero and access calls to action', () => {
    renderWithProviders(<LandingPage />)

    expect(
      screen.getByRole('heading', { level: 1, name: /from land records to real projects/i }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /get started/i }).length).toBeGreaterThan(0)
    expect(
      screen.getByRole('link', { name: /sign in to landnexus/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/smarter land acquisition workflows/i)).toBeInTheDocument()
  })

  it('shows the landing page for an anonymous visitor at the root entry', () => {
    renderWithProviders(<RootEntry />, { auth: { status: 'anonymous' } })

    expect(
      screen.getByRole('heading', { level: 1, name: /from land records to real projects/i }),
    ).toBeInTheDocument()
  })

  it('links each marketing section from the header navigation', () => {
    renderWithProviders(<LandingPage />)

    expect(screen.getAllByRole('link', { name: 'How it works' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Platform' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Impact' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'For everyone' }).length).toBeGreaterThan(0)
  })
})
