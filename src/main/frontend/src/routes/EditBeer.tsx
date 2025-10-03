import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import BeerForm, { BeerFormValues } from '../components/beers/BeerForm'
import Loading from '../components/common/Loading'
import EmptyState from '../components/common/EmptyState'
import { getBeer, updateBeer, Beer } from '../services/beers'

export default function EditBeer() {
  const { id } = useParams()
  const beerId = Number(id)
  const navigate = useNavigate()

  const [beer, setBeer] = useState<Beer | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!beerId) return
    setLoading(true)
    setError(null)
    getBeer(beerId)
      .then(setBeer)
      .catch((e) => setError(e))
      .finally(() => setLoading(false))
  }, [beerId])

  const onSubmit = async (values: BeerFormValues) => {
    if (!beerId) return
    try {
      const updated = await updateBeer(beerId, { ...beer, ...values })
      navigate(`/beers/${updated.id}`)
    } catch (e) {
      throw e
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Edit Beer</h2>
      {loading && <Loading />}
      {error && <EmptyState title={error.message || 'Not found'} description={(error as any).problem?.detail ?? 'Unable to load beer.'} />}
      {!loading && !error && beer && (
        <BeerForm initialValues={beer} onSubmit={onSubmit} submittingText="Updating..." />
      )}
    </div>
  )
}
