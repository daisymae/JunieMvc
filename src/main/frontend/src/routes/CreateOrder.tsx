import { FormEvent, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Loading from '../components/common/Loading'
import { listCustomers, Customer } from '../services/customers'
import { listBeers, Beer } from '../services/beers'
import { CreateBeerOrderCommand, createOrder } from '../services/orders'

export default function CreateOrder() {
  const [customers, setCustomers] = useState<Customer[] | null>(null)
  const [beers, setBeers] = useState<Beer[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [customerId, setCustomerId] = useState<number | ''>('')
  const [lines, setLines] = useState<Array<{ beerId: number | ''; orderQuantity: number | '' }>>([
    { beerId: '', orderQuantity: '' },
  ])
  const navigate = useNavigate()

  useEffect(() => {
    let active = true
    Promise.all([listCustomers(), listBeers({ size: 100 })])
      .then(([cs, bs]) => {
        if (!active) return
        setCustomers(cs)
        setBeers(bs.content)
      })
      .catch((e) => { if (active) setError(e?.message ?? 'Failed to load options') })
    return () => { active = false }
  }, [])

  function addLine() {
    setLines((prev) => [...prev, { beerId: '', orderQuantity: '' }])
  }
  function removeLine(idx: number) {
    setLines((prev) => prev.filter((_, i) => i !== idx))
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!customerId) { setError('Customer is required'); return }
    const preparedLines = lines
      .filter((l) => l.beerId !== '' && l.orderQuantity !== '')
      .map((l) => ({ beerId: Number(l.beerId), orderQuantity: Number(l.orderQuantity) }))
    if (preparedLines.length === 0) { setError('Add at least one order line'); return }

    const cmd: CreateBeerOrderCommand = {
      customerId: Number(customerId),
      beerOrderLines: preparedLines,
    }
    try {
      setSaving(true)
      const created = await createOrder(cmd)
      navigate(`/orders/${created.id}`)
    } catch (err: any) {
      setError(err?.message ?? 'Failed to create order')
    } finally {
      setSaving(false)
    }
  }

  if (!customers || !beers) return <Loading />

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Create Order</h2>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <form className="space-y-4" onSubmit={onSubmit}>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-zinc-600">Customer</label>
          <select className="border rounded px-2 py-1" value={customerId}
                  onChange={(e) => setCustomerId(e.target.value ? Number(e.target.value) : '')} required>
            <option value="">Select customer…</option>
            {customers.map(c => (
              <option key={c.id} value={c.id}>{c.name} (#{c.id})</option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium">Order Lines</h3>
            <button type="button" onClick={addLine} className="text-sm underline">Add line</button>
          </div>
          <div className="grid gap-3">
            {lines.map((line, idx) => (
              <div key={idx} className="grid gap-2 sm:grid-cols-[1fr_140px_auto] items-end">
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-zinc-600">Beer</label>
                  <select className="border rounded px-2 py-1" value={line.beerId}
                          onChange={(e) => {
                            const v = e.target.value ? Number(e.target.value) : ''
                            setLines((prev) => prev.map((l, i) => i === idx ? { ...l, beerId: v } : l))
                          }} required>
                    <option value="">Select beer…</option>
                    {beers.map(b => (
                      <option key={b.id} value={b.id}>{b.beerName} (#{b.id})</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-zinc-600">Quantity</label>
                  <input type="number" min={1} className="border rounded px-2 py-1" value={line.orderQuantity}
                         onChange={(e) => {
                           const v = e.target.value ? Number(e.target.value) : ''
                           setLines((prev) => prev.map((l, i) => i === idx ? { ...l, orderQuantity: v } : l))
                         }} required />
                </div>
                <div className="pb-1">
                  <button type="button" onClick={() => removeLine(idx)} className="text-sm text-red-600">Remove</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 border rounded px-3 py-1 bg-zinc-900 text-white disabled:opacity-50">Create Order</button>
        </div>
      </form>
    </div>
  )
}
