import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import CustomerForm, { CustomerFormValues } from '../components/customers/CustomerForm'
import { Customer, getCustomer, updateCustomer } from '../services/customers'
import Loading from '../components/common/Loading'
import EmptyState from '../components/common/EmptyState'

export default function EditCustomer() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [customer, setCustomer] = useState<Customer | null>(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    getCustomer(Number(id))
      .then(setCustomer)
      .catch((e) => setError(e))
      .finally(() => setLoading(false))
  }, [id])

  const onSubmit = async (values: CustomerFormValues) => {
    if (!id) return
    const saved = await updateCustomer(Number(id), values)
    navigate(`/customers/${saved.id ?? id}`)
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Edit Customer</h2>
      {loading && <Loading />}
      {error && <EmptyState title={error.message || 'Not found'} description={(error as any).problem?.detail ?? 'Unable to load customer.'} />}
      {!loading && !error && customer && (
        <CustomerForm initialValues={customer} onSubmit={onSubmit} submittingText="Saving..." />
      )}
    </div>
  )
}
