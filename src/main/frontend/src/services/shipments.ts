import http from '../lib/http'

export type Shipment = {
  id?: number
  orderId?: number
  shipmentDate: string // ISO date (yyyy-MM-dd)
  carrier: string
  trackingNumber: string
}

export async function listShipmentsByOrder(orderId: number) {
  const res = await http.get<Shipment[]>(`/orders/${orderId}/shipments`)
  return res.data
}

export async function createShipment(orderId: number, payload: Omit<Shipment, 'id' | 'orderId'>) {
  const res = await http.post<Shipment>(`/orders/${orderId}/shipments`, payload)
  return res.data
}

export async function getShipment(id: number) {
  const res = await http.get<Shipment>(`/shipments/${id}`)
  return res.data
}

export async function updateShipment(id: number, payload: Omit<Shipment, 'id' | 'orderId'>) {
  const res = await http.put<Shipment>(`/shipments/${id}`, payload)
  return res.data
}

export async function deleteShipment(id: number) {
  await http.delete<void>(`/shipments/${id}`)
}
