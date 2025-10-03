import { Link, useParams } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import Loading from '../components/common/Loading'
import Table, { THead, TBody, TR, TH, TD } from '../components/common/Table'
import { BeerOrder, getOrder } from '../services/orders'

export default function OrderDetails() {
  const { id } = useParams()
  const [order, setOrder] = useState<BeerOrder | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    let active = true
    getOrder(Number(id))
      .then((data) => {
        if (!active) return
        setOrder(data)
      })
      .catch((e) => {
        if (!active) return
        if (e?.status === 404) setError('Order not found.')
        else setError(e?.message ?? 'Failed to load order')
      })
    return () => { active = false }
  }, [id])

  const totalQty = useMemo(() => order?.beerOrderLines?.reduce((sum, l) => sum + (l.orderQuantity ?? 0), 0) ?? 0, [order])

  if (error) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Order Details</h2>
        <div className="text-red-600 text-sm">{error}</div>
      </div>
    )
  }

  if (!order) return <Loading />

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Order #{order.id}</h2>
        <Link className="text-sm underline" to={`/orders/${order.id}/shipments`}>Shipments</Link>
      </div>

      <div className="text-sm text-zinc-700">Status: <span className="font-medium">{order.orderStatus ?? 'NEW'}</span></div>
      <div className="text-sm text-zinc-700">Customer ID: <span className="font-mono">{order.customerId}</span></div>
      <div className="text-sm text-zinc-700">Created: {order.createdDate ? new Date(order.createdDate).toLocaleString() : '—'}</div>

      <div>
        <h3 className="font-medium mb-2">Order Lines ({order.beerOrderLines?.length ?? 0})</h3>
        <Table>
          <THead>
            <TR>
              <TH>#</TH>
              <TH>Beer</TH>
              <TH>Style</TH>
              <TH>Qty</TH>
            </TR>
          </THead>
          <TBody>
            {order.beerOrderLines?.map((l, idx) => (
              <TR key={l.id ?? idx}>
                <TD>{idx + 1}</TD>
                <TD>{l.beerName ?? l.beerId}</TD>
                <TD>{l.beerStyle ?? '—'}</TD>
                <TD>{l.orderQuantity}</TD>
              </TR>
            ))}
          </TBody>
        </Table>
        <div className="text-right mt-2 text-sm">Total Qty: <span className="font-medium">{totalQty}</span></div>
      </div>
    </div>
  )
}
