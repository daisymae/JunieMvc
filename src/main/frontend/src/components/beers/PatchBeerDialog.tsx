import { useState } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Beer, BeerPatch } from '../../services/beers'

// Minimal dialog substitute using a simple conditional panel
// In a real app we'd use a modal from shadcn/radix, but keep it simple for now

type Props = {
  open: boolean
  beer?: Beer
  onClose: () => void
  onPatch: (patch: BeerPatch) => Promise<void> | void
}

export default function PatchBeerDialog({ open, beer, onClose, onPatch }: Props) {
  const [name, setName] = useState<string>(beer?.beerName ?? '')
  const [description, setDescription] = useState<string>(beer?.description ?? '')
  const [quantity, setQuantity] = useState<number>(beer?.quantityOnHand ?? 0)
  const [submitting, setSubmitting] = useState(false)

  if (!open) return null

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setSubmitting(true)
      await onPatch({ beerName: name || undefined, description: description || undefined, quantityOnHand: Number(quantity) })
      onClose()
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-md shadow-lg p-4 w-[480px] max-w-[95vw]">
        <h3 className="text-lg font-semibold mb-2">Patch Beer</h3>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="block text-xs text-zinc-600 mb-1">Name</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={beer?.beerName ?? ''} />
          </div>
          <div>
            <label className="block text-xs text-zinc-600 mb-1">Description</label>
            <textarea className="w-full h-20 rounded-md border border-zinc-300 p-2 text-sm" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs text-zinc-600 mb-1">Quantity</label>
            <Input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={submitting}>{submitting ? 'Saving...' : 'Save'}</Button>
          </div>
        </form>
      </div>
    </div>
  )
}
