import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Loading from '../components/common/Loading'
import EmptyState from '../components/common/EmptyState'
import { Customer, getCustomer } from '../services/customers'
import { Button } from '../components/ui/button'

export default function CustomerDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    getCustomer(Number(id))
      .then(setCustomer)
      .catch((e) => setError(e))
      .finally(() => setLoading(false))
  }, [id])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Customer Details</h2>
        {id && (
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={() => navigate(`/customers/${id}/edit`)}>Edit</Button>
            <Button onClick={() => navigate('/customers')}>Back</Button>
          </div>
        )}
      </div>

      {loading && <Loading />}
      {error && <EmptyState title={error.message || 'Not found'} description={(error as any).problem?.detail ?? 'Unable to load customer.'} />}
      {!loading && !error && !customer && (
        <EmptyState title="Not found" description="Customer does not exist." />
      )}

      {!loading && !error && customer && (
        <div className="space-y-2 text-sm">
          <div><span className="text-zinc-600">Name: </span>{customer.name}</div>
          <div><span className="text-zinc-600">Email: </span>{customer.email}</div>
          {customer.phoneNumber && <div><span className="text-zinc-600">Phone: </span>{customer.phoneNumber}</div>}
          {(customer.addressLine1 || customer.addressLine2) && (
            <div>
              <div className="text-zinc-600">Address</div>
              <div>{customer.addressLine1}</div>
              {customer.addressLine2 && <div>{customer.addressLine2}</div>}
              <div>{[customer.city, customer.state, customer.zipCode].filter(Boolean).join(', ')}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
