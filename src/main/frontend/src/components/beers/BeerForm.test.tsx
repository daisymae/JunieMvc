import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import BeerForm from './BeerForm'

describe('BeerForm', () => {
  it('shows validation messages for required fields and calls onSubmit when valid', async () => {
    const onSubmit = jest.fn()
    render(<BeerForm onSubmit={onSubmit} />)

    fireEvent.click(screen.getByText('Save'))

    expect(await screen.findByText('Name must be at least 3 characters')).toBeInTheDocument()
    expect(await screen.findByText('Style must be at least 3 characters')).toBeInTheDocument()

    // fill valid values
    fireEvent.change(screen.getByPlaceholderText('e.g., Galaxy Cat'), { target: { value: 'Galaxy Cat' } })
    fireEvent.change(screen.getByPlaceholderText('e.g., IPA'), { target: { value: 'IPA' } })

    fireEvent.click(screen.getByText('Save'))

    expect(onSubmit).toHaveBeenCalled()
  })
})
