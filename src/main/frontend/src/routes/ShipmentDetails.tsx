import { FormEvent, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Loading from '../components/common/Loading'
import { Shipment, deleteShipment, getShipment, updateShipment } from '../services/shipments'

export default function ShipmentDetails() {
  const { id } = useParams()
  const [shipment, setShipment] = useState<Shipment | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (!id) return
    let active = true
    getShipment(Number(id))
      .then((data) => { if (active) setShipment(data) })
      .catch((e) => { if (active) setError(e?.message ?? 'Failed to load shipment') })
    return () => { active = false }
  }, [id])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!shipment || !shipment.id) return
    setSaving(true)
    setError(null)
    try {
      const updated = await updateShipment(shipment.id, {
        shipmentDate: shipment.shipmentDate,
        carrier: shipment.carrier,
        trackingNumber: shipment.trackingNumber,
      })
      setShipment(updated)
    } catch (err: any) {
      if (err?.status === 409) setError('Tracking number must be unique.')
      else setError(err?.message ?? 'Failed to update shipment')
    } finally {
      setSaving(false)
    }
  }

  async function onDelete() {
    if (!shipment?.id) return
    if (!confirm('Delete this shipment?')) return
    try {
      await deleteShipment(shipment.id)
      navigate(-1)
    } catch (err: any) {
      setError(err?.message ?? 'Failed to delete shipment')
    }
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Shipment Details</h2>
        <div className="text-red-600 text-sm">{error}</div>
      </div>
    )
  }

  if (!shipment) return <Loading />

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Shipment #{shipment.id}</h2>
      <form className="grid gap-2 sm:grid-cols-3" onSubmit={onSubmit}>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-zinc-600">Shipment Date</label>
          <input type="date" className="border rounded px-2 py-1" value={shipment.shipmentDate}
                 onChange={(e) => setShipment({ ...shipment, shipmentDate: e.target.value })} required />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-zinc-600">Carrier</label>
          <input type="text" className="border rounded px-2 py-1" value={shipment.carrier}
                 onChange={(e) => setShipment({ ...shipment, carrier: e.target.value })} required />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-zinc-600">Tracking Number</label>
          <input type="text" className="border rounded px-2 py-1" value={shipment.trackingNumber}
                 onChange={(e) => setShipment({ ...shipment, trackingNumber: e.target.value })} required />
        </div>
        <div className="sm:col-span-3 flex gap-2 mt-2">
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 border rounded px-3 py-1 bg-zinc-900 text-white disabled:opacity-50">Save</button>
          <button type="button" onClick={onDelete} className="inline-flex items-center gap-2 border rounded px-3 py-1 text-red-600 border-red-600">Delete</button>
        </div>
      </form>
    </div>
  )
}
