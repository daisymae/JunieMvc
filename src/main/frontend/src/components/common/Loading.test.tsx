import { render, screen } from '@testing-library/react'
import React from 'react'
import Loading from './Loading'

describe('Loading component', () => {
  it('renders default message', () => {
    render(<Loading />)
    expect(screen.getByRole('status')).toHaveTextContent('Loading...')
  })

  it('renders custom message', () => {
    render(<Loading message="Please wait" />)
    expect(screen.getByRole('status')).toHaveTextContent('Please wait')
  })
})
