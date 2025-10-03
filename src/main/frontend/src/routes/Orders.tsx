import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Table, { THead, TBody, TR, TH, TD } from '../components/common/Table'
import EmptyState from '../components/common/EmptyState'
import { BeerOrder, listOrders } from '../services/orders'

export default function Orders() {
  const [orders, setOrders] = useState<BeerOrder[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    let active = true
    listOrders()
      .then((data) => {
        if (!active) return
        setOrders(data)
      })
      .catch((e) => {
        if (!active) return
        setError(e?.message ?? 'Failed to load orders')
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Orders</h2>
        <Link to="/orders/new" className="text-sm underline">New Order</Link>
      </div>

      {error && <div className="text-red-600 text-sm">{error}</div>}

      {orders === null ? (
        <div className="text-sm text-zinc-600">Loading…</div>
      ) : orders.length === 0 ? (
        <EmptyState title="No orders" description="Create your first order to get started." />
      ) : (
        <Table>
          <THead>
            <TR>
              <TH>Id</TH>
              <TH>Status</TH>
              <TH>Customer</TH>
              <TH>Created</TH>
              <TH>Lines</TH>
            </TR>
          </THead>
          <TBody>
            {orders.map((o) => (
              <TR key={o.id} onClick={() => navigate(`/orders/${o.id}`)}>
                <TD className="font-mono">{o.id}</TD>
                <TD>{o.orderStatus ?? '—'}</TD>
                <TD>{o.customerId}</TD>
                <TD>{o.createdDate ? new Date(o.createdDate).toLocaleString() : '—'}</TD>
                <TD>{o.beerOrderLines?.length ?? 0}</TD>
              </TR>
            ))}
          </TBody>
        </Table>
      )}
    </div>
  )
}
