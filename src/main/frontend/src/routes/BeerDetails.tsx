import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Loading from '../components/common/Loading'
import EmptyState from '../components/common/EmptyState'
import { Beer, getBeer, patchBeer } from '../services/beers'
import { Button } from '../components/ui/button'
import PatchBeerDialog from '../components/beers/PatchBeerDialog'

export default function BeerDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const beerId = Number(id)
  const [beer, setBeer] = useState<Beer | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [patchOpen, setPatchOpen] = useState(false)

  useEffect(() => {
    if (!beerId) return
    setLoading(true)
    setError(null)
    getBeer(beerId)
      .then(setBeer)
      .catch((e) => setError(e))
      .finally(() => setLoading(false))
  }, [beerId])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Beer Details</h2>
        {beer && (
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => navigate(`/beers/${beer.id}/edit`)}>Edit</Button>
            <Button onClick={() => setPatchOpen(true)}>Patch</Button>
          </div>
        )}
      </div>

      {loading && <Loading />}
      {error && (
        <EmptyState title={error.message || 'Not found'} description={(error as any).problem?.detail ?? 'Unable to load beer.'} />
      )}
      {!loading && !error && !beer && (
        <EmptyState title="Not found" description="Beer does not exist." />
      )}

      {beer && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-zinc-500">Name</div>
            <div className="font-medium">{beer.beerName}</div>
          </div>
          <div>
            <div className="text-sm text-zinc-500">Style</div>
            <div className="font-medium">{beer.beerStyle}</div>
          </div>
          <div>
            <div className="text-sm text-zinc-500">Price</div>
            <div className="font-medium">{beer.price?.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-sm text-zinc-500">Quantity</div>
            <div className="font-medium">{beer.quantityOnHand ?? 0}</div>
          </div>
          <div className="md:col-span-2">
            <div className="text-sm text-zinc-500">Description</div>
            <div className="font-medium">{beer.description || '—'}</div>
          </div>
        </div>
      )}
    </div>
  )
}
