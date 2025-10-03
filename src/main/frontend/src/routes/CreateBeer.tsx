import { useNavigate } from 'react-router-dom'
import BeerForm, { BeerFormValues } from '../components/beers/BeerForm'
import { createBeer } from '../services/beers'

export default function CreateBeer() {
  const navigate = useNavigate()

  const onSubmit = async (values: BeerFormValues) => {
    try {
      const created = await createBeer(values)
      if (created?.id) {
        navigate(`/beers/${created.id}`)
      } else {
        navigate('/beers')
      }
    } catch (e) {
      // http interceptor will log; keep user on page
      throw e
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">New Beer</h2>
      <BeerForm onSubmit={onSubmit} submittingText="Creating..." />
    </div>
  )
}
