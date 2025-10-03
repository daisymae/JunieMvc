import * as shipments from '../shipments'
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

describe('shipments service', () => {
  it('lists shipments by order', async () => {
    mockedHttp.get.mockResolvedValueOnce({ data: [{ id: 1, orderId: 5, shipmentDate: '2024-01-01', carrier: 'UPS', trackingNumber: 'T1' }] })
    const list = await shipments.listShipmentsByOrder(5)
    expect(mockedHttp.get).toHaveBeenCalledWith('/orders/5/shipments')
    expect(list[0].orderId).toBe(5)
  })

  it('createShipment handles 409 ProblemDetails', async () => {
    const problem = { title: 'Conflict', status: 409, detail: 'Duplicate tracking' }
    const err = Object.assign(new Error(problem.title), { problem, status: 409 })
    mockedHttp.post.mockRejectedValueOnce(err)
    await expect(shipments.createShipment(1, { shipmentDate: '2024-01-01', carrier: 'UPS', trackingNumber: 'X' })).rejects.toMatchObject({ problem })
  })
})
