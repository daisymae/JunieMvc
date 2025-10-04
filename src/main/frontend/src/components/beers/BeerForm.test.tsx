import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import BeerForm from './BeerForm'

describe('BeerForm', () => {
  it('shows validation messages for required fields and calls onSubmit when valid', async () => {
    const onSubmit = jest.fn()
    render(<BeerForm onSubmit={onSubmit} />)

    fireEvent.click(screen.getByText('Save'))

    expect(await screen.findByText('Name must be at least 3 characters')).toBeInTheDocument()
    expect(await screen.findByText('Select a style')).toBeInTheDocument()
    expect(await screen.findByText('UPC is required')).toBeInTheDocument()

    // fill valid values
    fireEvent.change(screen.getByPlaceholderText('e.g., Galaxy Cat'), { target: { value: 'Galaxy Cat' } })
    // select style from dropdown
    const styleSelect = screen.getByRole('combobox')
    fireEvent.change(styleSelect, { target: { value: 'IPA' } })
    // upc
    fireEvent.change(screen.getByPlaceholderText('e.g., 012345678905'), { target: { value: '012345678905' } })

    fireEvent.click(screen.getByText('Save'))

    expect(onSubmit).toHaveBeenCalled()
  })
})
