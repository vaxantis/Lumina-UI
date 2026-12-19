import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Progress } from './progress'

describe('Progress', () => {
  it('exposes the value to assistive tech', () => {
    render(<Progress value={40} aria-label="Upload" />)
    const bar = screen.getByRole('progressbar', { name: 'Upload' })
    expect(bar).toHaveAttribute('aria-valuenow', '40')
    expect(bar).toHaveAttribute('data-state', 'loading')
  })

  it('is indeterminate without a value', () => {
    render(<Progress aria-label="Working" />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('data-state', 'indeterminate')
  })

  it('applies the variant class', () => {
    render(<Progress value={10} variant="success" aria-label="Upload" />)
    expect(screen.getByRole('progressbar')).toHaveClass('lumina-progress', 'lumina-progress--success')
  })
})
