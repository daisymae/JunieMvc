import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import CustomerForm from './CustomerForm'

describe('CustomerForm', () => {
  it('validates name and email and calls onSubmit when valid', async () => {
    const onSubmit = jest.fn()
    render(<CustomerForm onSubmit={onSubmit} />)

    fireEvent.click(screen.getByText('Save'))

    expect(await screen.findByText('Name must be at least 2 characters')).toBeInTheDocument()
    expect(await screen.findByText('Valid email is required')).toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('e.g., John Doe'), { target: { value: 'John' } })
    fireEvent.change(screen.getByPlaceholderText('e.g., john@example.com'), { target: { value: 'john@example.com' } })

    fireEvent.click(screen.getByText('Save'))

    expect(onSubmit).toHaveBeenCalled()
  })
})
