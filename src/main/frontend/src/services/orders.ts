import http from '../lib/http'

export type BeerOrderLine = {
  id?: number
  version?: number
  beerId: number
  beerName?: string
  beerStyle?: string
  upc?: string
  orderQuantity: number
}

export type BeerOrder = {
  id?: number
  version?: number
  orderStatus?: string
  orderStatusCallbackUrl?: string
  customerId: number
  beerOrderLines: BeerOrderLine[]
  createdDate?: string
  updateDate?: string
}

export type CreateBeerOrderCommand = {
  customerId: number
  orderStatusCallbackUrl?: string
  beerOrderLines: Array<Pick<BeerOrderLine, 'beerId' | 'orderQuantity'>>
}

export async function listOrders() {
  const res = await http.get<BeerOrder[]>('/orders')
  return res.data
}

export async function getOrder(id: number) {
  const res = await http.get<BeerOrder>(`/orders/${id}`)
  return res.data
}

export async function createOrder(cmd: CreateBeerOrderCommand) {
  const res = await http.post<BeerOrder>('/orders', cmd)
  return res.data
}
