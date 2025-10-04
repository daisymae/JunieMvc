import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import Beers from '../Beers'
import { MemoryRouter } from 'react-router-dom'

// Share spies with the mock so we can assert calls
const setBeerName = jest.fn()
const setPage = jest.fn()
const setBeerStyle = jest.fn()

jest.mock('../../hooks/useBeers', () => {
  return {
    __esModule: true,
    default: jest.fn(() => ({
      data: {
        content: [
          { id: 1, beerName: 'Galaxy Cat', beerStyle: 'IPA', price: 9.99, quantityOnHand: 12 },
          { id: 2, beerName: 'Pale Ale', beerStyle: 'PALE_ALE', price: 7.5, quantityOnHand: 5 },
        ],
        totalElements: 2,
        totalPages: 1,
        size: 10,
        number: 0,
      },
      loading: false,
      error: null,
      page: 0,
      size: 10,
      beerName: '',
      beerStyle: '',
      setPage,
      setBeerName,
      setBeerStyle,
      refetch: jest.fn(),
    })),
  }
})

describe('Beers route', () => {
  it('renders table and triggers filter state changes', () => {
    render(
      <MemoryRouter>
        <Beers />
      </MemoryRouter>
    )

    expect(screen.getByText('Beers')).toBeInTheDocument()
    expect(screen.getByText('Galaxy Cat')).toBeInTheDocument()

    const nameInput = screen.getByPlaceholderText('Search name') as HTMLInputElement
    fireEvent.change(nameInput, { target: { value: 'ipa' } })
    expect(setPage).toHaveBeenCalledWith(0)
    expect(setBeerName).toHaveBeenCalledWith('ipa')
  })
})
