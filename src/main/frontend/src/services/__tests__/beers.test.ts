import * as beers from '../beers'
import http from '../../lib/http'

jest.mock('../../lib/http', () => {
  return {
    __esModule: true,
    default: {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      patch: jest.fn(),
      delete: jest.fn(),
    },
  }
})

const mockedHttp = http as unknown as {
  get: jest.Mock
  post: jest.Mock
  put: jest.Mock
  patch: jest.Mock
  delete: jest.Mock
}

afterEach(() => {
  jest.resetAllMocks()
})

describe('beers service', () => {
  it('listBeers returns page content', async () => {
    mockedHttp.get.mockResolvedValueOnce({ data: { content: [{ beerName: 'IPA', beerStyle: 'IPA' }], totalElements: 1, totalPages: 1, size: 25, number: 0 } })
    const page = await beers.listBeers({ page: 0, size: 25, beerName: 'IPA' })
    expect(mockedHttp.get).toHaveBeenCalledWith('/beers', { params: { page: 0, size: 25, beerName: 'IPA' } })
    expect(page.content[0].beerName).toBe('IPA')
  })

  it('getBeer returns one', async () => {
    mockedHttp.get.mockResolvedValueOnce({ data: { id: 1, beerName: 'Lager', beerStyle: 'LAGER' } })
    const b = await beers.getBeer(1)
    expect(mockedHttp.get).toHaveBeenCalledWith('/beers/1')
    expect(b.id).toBe(1)
  })

  it('createBeer returns created', async () => {
    mockedHttp.post.mockResolvedValueOnce({ data: { id: 10, beerName: 'New', beerStyle: 'ALE' } })
    const created = await beers.createBeer({ beerName: 'New', beerStyle: 'ALE' })
    expect(mockedHttp.post).toHaveBeenCalled()
    expect(created.id).toBe(10)
  })

  it('patchBeer maps ProblemDetails error', async () => {
    const problem = { title: 'Not Found', status: 404, detail: 'Missing' }
    const err = Object.assign(new Error(problem.title), { problem, status: 404 })
    mockedHttp.patch.mockRejectedValueOnce(err)
    await expect(beers.patchBeer(99, { beerName: 'x' })).rejects.toMatchObject({ problem })
  })
})
