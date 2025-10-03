import http from '../lib/http'

export type Customer = {
  id?: number
  version?: number
  name: string
  email: string
  phoneNumber?: string
  addressLine1?: string
  addressLine2?: string
  city?: string
  state?: string
  zipCode?: string
}

export async function listCustomers() {
  const res = await http.get<Customer[]>('/customers')
  return res.data
}

export async function getCustomer(id: number) {
  const res = await http.get<Customer>(`/customers/${id}`)
  return res.data
}

export async function createCustomer(input: Omit<Customer, 'id' | 'version'>) {
  const res = await http.post<Customer>('/customers', input)
  return res.data
}

export async function updateCustomer(id: number, input: Omit<Customer, 'id'>) {
  const res = await http.put<Customer>(`/customers/${id}`, input)
  return res.data
}

export async function deleteCustomer(id: number) {
  await http.delete<void>(`/customers/${id}`)
}
