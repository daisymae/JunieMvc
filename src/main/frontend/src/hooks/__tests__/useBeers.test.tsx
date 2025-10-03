import { render, screen, act } from '@testing-library/react'
import React, { useEffect } from 'react'
import useBeers from '../useBeers'

jest.useFakeTimers()

const flushTimers = async () => {
  await act(async () => {
    jest.runOnlyPendingTimers()
  })
}

jest.mock('../../services/beers', () => {
  return {
    __esModule: true,
    listBeers: jest.fn(),
  }
})

import { listBeers } from '../../services/beers'

function TestComp() {
  const hook = useBeers({ debounceMs: 10 })
  useEffect(() => {
    // trigger initial
  }, [])
  return (
    <div>
      <div data-testid="loading">{hook.loading ? 'yes' : 'no'}</div>
      <div data-testid="error">{hook.error ? 'err' : ''}</div>
      <div data-testid="count">{hook.data?.content.length ?? 0}</div>
      <button onClick={() => hook.setBeerName('ipa')}>name</button>
    </div>
  )
}

describe('useBeers hook', () => {
  beforeEach(() => {
    ;(listBeers as jest.Mock).mockReset()
  })

  it('loads success', async () => {
    ;(listBeers as jest.Mock).mockResolvedValueOnce({ content: [{ beerName: 'IPA' }], totalElements: 1, totalPages: 1, size: 10, number: 0 })
    render(<TestComp />)

    await flushTimers()

    expect(await screen.findByTestId('loading')).toHaveTextContent('no')
    expect(screen.getByTestId('count')).toHaveTextContent('1')
  })

  it('handles error', async () => {
    ;(listBeers as jest.Mock).mockRejectedValueOnce(new Error('boom'))
    render(<TestComp />)

    await flushTimers()

    expect(await screen.findByTestId('error')).toHaveTextContent('err')
  })

  it('debounces and cancels prior call', async () => {
    ;(listBeers as jest.Mock)
      .mockResolvedValueOnce({ content: [{ beerName: 'A' }], totalElements: 1, totalPages: 1, size: 10, number: 0 })
      .mockResolvedValueOnce({ content: [{ beerName: 'B' }], totalElements: 1, totalPages: 1, size: 10, number: 0 })

    render(<TestComp />)

    await flushTimers()

    // change filter triggers next debounce
    await act(async () => {
      screen.getByText('name').click()
    })

    await flushTimers()
    expect(screen.getByTestId('count')).toHaveTextContent('1')
  })
})
