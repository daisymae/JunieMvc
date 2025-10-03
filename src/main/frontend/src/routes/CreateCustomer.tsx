import { useNavigate } from 'react-router-dom'
import CustomerForm, { CustomerFormValues } from '../components/customers/CustomerForm'
import { createCustomer } from '../services/customers'

export default function CreateCustomer() {
  const navigate = useNavigate()

  const onSubmit = async (values: CustomerFormValues) => {
    const saved = await createCustomer(values)
    if (saved.id) {
      navigate(`/customers/${saved.id}`)
    } else {
      navigate('/customers')
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">New Customer</h2>
      <CustomerForm onSubmit={onSubmit} submittingText="Creating..." />
    </div>
  )
}
