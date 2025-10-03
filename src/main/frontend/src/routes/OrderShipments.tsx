import { FormEvent, useEffect, useState } from 'react'
import EmptyState from '../components/common/EmptyState'
import Loading from '../components/common/Loading'
import { useParams, useNavigate } from 'react-router-dom'
import Table, { THead, TBody, TR, TH, TD } from '../components/common/Table'
import { Shipment, createShipment, listShipmentsByOrder } from '../services/shipments'

export default function OrderShipments() {
  const { orderId } = useParams()
  const [shipments, setShipments] = useState<Shipment[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({ shipmentDate: '', carrier: '', trackingNumber: '' })
  const navigate = useNavigate()

  useEffect(() => {
    if (!orderId) return
    let active = true
    listShipmentsByOrder(Number(orderId))
      .then((data) => { if (active) setShipments(data) })
      .catch((e) => { if (active) setError(e?.message ?? 'Failed to load shipments') })
    return () => { active = false }
  }, [orderId])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!orderId) return
    try {
      const created = await createShipment(Number(orderId), form)
      // refresh list
      setShipments((prev) => prev ? [created, ...prev] : [created])
      setForm({ shipmentDate: '', carrier: '', trackingNumber: '' })
    } catch (err: any) {
      if (err?.status === 409) setError('Tracking number must be unique.')
      else setError(err?.message ?? 'Failed to create shipment')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Shipments for Order {orderId}</h3>
      </div>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      {shipments === null ? (
        <Loading message="Loading shipments…" />
      ) : shipments.length === 0 ? (
        <EmptyState title="No shipments yet" description="Create a shipment for this order." />
      ) : (
        <Table>
          <THead>
            <TR>
              <TH>ID</TH>
              <TH>Date</TH>
              <TH>Carrier</TH>
              <TH>Tracking</TH>
            </TR>
          </THead>
          <TBody>
            {shipments.map(s => (
              <TR key={s.id} onClick={() => navigate(`/shipments/${s.id}`)}>
                <TD>{s.id}</TD>
                <TD>{s.shipmentDate}</TD>
                <TD>{s.carrier}</TD>
                <TD>{s.trackingNumber}</TD>
              </TR>
            ))}
          </TBody>
        </Table>
      )}

      <div className="border rounded-md p-3">
        <h4 className="font-medium mb-2">Create Shipment</h4>
        <form className="grid gap-2 sm:grid-cols-3" onSubmit={onSubmit}>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-zinc-600">Shipment Date</label>
            <input type="date" className="border rounded px-2 py-1" value={form.shipmentDate} onChange={(e) => setForm({ ...form, shipmentDate: e.target.value })} required />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-zinc-600">Carrier</label>
            <input type="text" className="border rounded px-2 py-1" value={form.carrier} onChange={(e) => setForm({ ...form, carrier: e.target.value })} required />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-zinc-600">Tracking Number</label>
            <input type="text" className="border rounded px-2 py-1" value={form.trackingNumber} onChange={(e) => setForm({ ...form, trackingNumber: e.target.value })} required />
          </div>
          <div className="sm:col-span-3">
            <button type="submit" className="mt-2 inline-flex items-center gap-2 border rounded px-3 py-1 bg-zinc-900 text-white">Create</button>
          </div>
        </form>
      </div>
    </div>
  )
}
