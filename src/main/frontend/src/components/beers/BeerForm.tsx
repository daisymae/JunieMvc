import { useEffect, useMemo, useState } from 'react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Beer } from '../../services/beers'
import { BEER_STYLES } from '../../constants/beerStyles'

export type BeerFormValues = {
  beerName: string
  beerStyle: string
  upc: string
  price?: number
  quantityOnHand?: number
  description?: string
}

type Props = {
  initialValues?: Partial<Beer>
  onSubmit: (values: BeerFormValues) => Promise<void> | void
  submittingText?: string
}

export default function BeerForm({ initialValues, onSubmit, submittingText = 'Saving...' }: Props) {
  const [values, setValues] = useState<BeerFormValues>({
    beerName: initialValues?.beerName ?? '',
    beerStyle: initialValues?.beerStyle ?? '',
    upc: initialValues?.upc ?? '',
    price: initialValues?.price,
    quantityOnHand: initialValues?.quantityOnHand ?? 0,
    description: initialValues?.description ?? '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setValues({
      beerName: initialValues?.beerName ?? '',
      beerStyle: initialValues?.beerStyle ?? '',
      upc: initialValues?.upc ?? '',
      price: initialValues?.price,
      quantityOnHand: initialValues?.quantityOnHand ?? 0,
      description: initialValues?.description ?? '',
    })
  }, [initialValues?.beerName, initialValues?.beerStyle, initialValues?.upc, initialValues?.price, initialValues?.quantityOnHand, initialValues?.description])

  const validate = useMemo(() => (v: BeerFormValues) => {
    const e: Record<string, string> = {}
    // Mirror typical backend rules used in Spring Boot Beer service
    if (!v.beerName || v.beerName.trim().length < 3) e.beerName = 'Name must be at least 3 characters'
    if (!v.beerStyle) e.beerStyle = 'Select a style'
    if (!v.upc || v.upc.trim().length < 5) e.upc = 'UPC is required'
    if (v.price !== undefined && (isNaN(v.price) || v.price < 0)) e.price = 'Price must be a positive number'
    if (v.quantityOnHand !== undefined && (isNaN(Number(v.quantityOnHand)) || Number(v.quantityOnHand) < 0)) e.quantityOnHand = 'Quantity must be >= 0'
    if (v.description && v.description.length > 1000) e.description = 'Description too long'
    return e
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const eMap = validate(values)
    setErrors(eMap)
    if (Object.keys(eMap).length > 0) return

    try {
      setSubmitting(true)
      await onSubmit({ ...values })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs text-zinc-600 mb-1">Name</label>
        <Input
          value={values.beerName}
          onChange={(e) => setValues((s) => ({ ...s, beerName: e.target.value }))}
          placeholder="e.g., Galaxy Cat"
        />
        {errors.beerName && <div className="text-xs text-red-600 mt-1">{errors.beerName}</div>}
      </div>

      <div>
        <label className="block text-xs text-zinc-600 mb-1">Style</label>
        <select
          className="w-full rounded-md border border-zinc-300 p-2 text-sm bg-white"
          value={values.beerStyle}
          onChange={(e) => setValues((s) => ({ ...s, beerStyle: e.target.value }))}
        >
          <option value="" disabled>Choose a style…</option>
          {BEER_STYLES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {errors.beerStyle && <div className="text-xs text-red-600 mt-1">{errors.beerStyle}</div>}
      </div>

      <div>
        <label className="block text-xs text-zinc-600 mb-1">UPC</label>
        <Input
          value={values.upc}
          onChange={(e) => setValues((s) => ({ ...s, upc: e.target.value }))}
          placeholder="e.g., 012345678905"
        />
        {errors.upc && <div className="text-xs text-red-600 mt-1">{errors.upc}</div>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-zinc-600 mb-1">Price</label>
          <Input
            type="number"
            step="0.01"
            value={values.price ?? ''}
            onChange={(e) => setValues((s) => ({ ...s, price: e.target.value === '' ? undefined : Number(e.target.value) }))}
            placeholder="e.g., 9.99"
          />
          {errors.price && <div className="text-xs text-red-600 mt-1">{errors.price}</div>}
        </div>
        <div>
          <label className="block text-xs text-zinc-600 mb-1">Quantity</label>
          <Input
            type="number"
            value={values.quantityOnHand ?? 0}
            onChange={(e) => setValues((s) => ({ ...s, quantityOnHand: Number(e.target.value) }))}
            placeholder="e.g., 42"
          />
          {errors.quantityOnHand && <div className="text-xs text-red-600 mt-1">{errors.quantityOnHand}</div>}
        </div>
      </div>

      <div>
        <label className="block text-xs text-zinc-600 mb-1">Description</label>
        <textarea
          className="w-full h-24 rounded-md border border-zinc-300 p-2 text-sm"
          value={values.description ?? ''}
          onChange={(e) => setValues((s) => ({ ...s, description: e.target.value }))}
          placeholder="Optional notes"
        />
        {errors.description && <div className="text-xs text-red-600 mt-1">{errors.description}</div>}
      </div>

      <div className="flex items-center gap-2">
        <Button type="submit" disabled={submitting}>{submitting ? submittingText : 'Save'}</Button>
      </div>
    </form>
  )
}
