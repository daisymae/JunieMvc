import http from '../lib/http'

export type Beer = {
  id?: number
  version?: number
  beerName: string
  beerStyle: string
  upc?: string
  quantityOnHand?: number
  price?: number
  description?: string
}

export type Page<T> = {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number // current page index (0-based)
}

export type BeerListQuery = {
  page?: number
  size?: number
  beerName?: string
  beerStyle?: string
}

export async function listBeers(query: BeerListQuery = {}) {
  const params: any = {}
  if (query.page !== undefined) params.page = query.page
  if (query.size !== undefined) params.size = query.size
  if (query.beerName) params.beerName = query.beerName
  if (query.beerStyle) params.beerStyle = query.beerStyle
  const res = await http.get<Page<Beer>>('/beers', { params })
  return res.data
}

export async function getBeer(id: number) {
  const res = await http.get<Beer>(`/beers/${id}`)
  return res.data
}

export async function createBeer(input: Omit<Beer, 'id' | 'version'>) {
  const res = await http.post<Beer>('/beers', input)
  return res.data
}

export async function updateBeer(id: number, input: Omit<Beer, 'id'>) {
  const res = await http.put<Beer>(`/beers/${id}`, input)
  return res.data
}

export type BeerPatch = Partial<Pick<Beer, 'beerName' | 'description' | 'quantityOnHand'>>
export async function patchBeer(id: number, patch: BeerPatch) {
  const res = await http.patch<Beer>(`/beers/${id}`, patch)
  return res.data
}

export async function deleteBeer(id: number) {
  await http.delete<void>(`/beers/${id}`)
}
