import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tabs, TabsList, TabsTrigger, TabsContent } from './tabs'

function Example(props: React.ComponentProps<typeof Tabs>) {
  return (
    <Tabs {...props}>
      <TabsList>
        <TabsTrigger value="one">One</TabsTrigger>
        <TabsTrigger value="two">Two</TabsTrigger>
      </TabsList>
      <TabsContent value="one">Panel one</TabsContent>
      <TabsContent value="two">Panel two</TabsContent>
    </Tabs>
  )
}

const indicatorIn = (el: HTMLElement) => el.querySelector('.lumina-tabs__indicator')

describe('Tabs', () => {
  it('renders the default panel and marks its trigger active', () => {
    render(<Example defaultValue="one" />)
    expect(screen.getByText('Panel one')).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('data-state', 'active')
  })

  it('draws the indicator inside the active trigger only', () => {
    render(<Example defaultValue="one" />)
    expect(indicatorIn(screen.getByRole('tab', { name: 'One' }))).toBeInTheDocument()
    expect(indicatorIn(screen.getByRole('tab', { name: 'Two' }))).toBeNull()
  })

  it('moves the indicator and panel when another tab is chosen', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Example defaultValue="one" onValueChange={onValueChange} />)
    await user.click(screen.getByRole('tab', { name: 'Two' }))
    expect(onValueChange).toHaveBeenCalledWith('two')
    expect(screen.getByText('Panel two')).toBeInTheDocument()
    expect(indicatorIn(screen.getByRole('tab', { name: 'Two' }))).toBeInTheDocument()
    expect(indicatorIn(screen.getByRole('tab', { name: 'One' }))).toBeNull()
  })

  it('follows a controlled value', () => {
    const { rerender } = render(<Example value="one" />)
    rerender(<Example value="two" />)
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('data-state', 'active')
  })

  it('applies the list variant class', () => {
    render(<Example defaultValue="one" variant="underline" />)
    expect(screen.getByRole('tablist')).toHaveClass('lumina-tabs__list', 'lumina-tabs__list--underline')
  })

  it('defaults to the segmented variant', () => {
    render(<Example defaultValue="one" />)
    expect(screen.getByRole('tablist')).toHaveClass('lumina-tabs__list--segmented')
  })
})
