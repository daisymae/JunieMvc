import { useEffect, useMemo, useState } from 'react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Customer } from '../../services/customers'

export type CustomerFormValues = {
  name: string
  email: string
  phoneNumber?: string
  addressLine1?: string
  addressLine2?: string
  city?: string
  state?: string
  zipCode?: string
}

type Props = {
  initialValues?: Partial<Customer>
  onSubmit: (values: CustomerFormValues) => Promise<void> | void
  submittingText?: string
}

export default function CustomerForm({ initialValues, onSubmit, submittingText = 'Saving...' }: Props) {
  const [values, setValues] = useState<CustomerFormValues>({
    name: initialValues?.name ?? '',
    email: initialValues?.email ?? '',
    phoneNumber: initialValues?.phoneNumber ?? '',
    addressLine1: initialValues?.addressLine1 ?? '',
    addressLine2: initialValues?.addressLine2 ?? '',
    city: initialValues?.city ?? '',
    state: initialValues?.state ?? '',
    zipCode: initialValues?.zipCode ?? '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setValues({
      name: initialValues?.name ?? '',
      email: initialValues?.email ?? '',
      phoneNumber: initialValues?.phoneNumber ?? '',
      addressLine1: initialValues?.addressLine1 ?? '',
      addressLine2: initialValues?.addressLine2 ?? '',
      city: initialValues?.city ?? '',
      state: initialValues?.state ?? '',
      zipCode: initialValues?.zipCode ?? '',
    })
  }, [
    initialValues?.name,
    initialValues?.email,
    initialValues?.phoneNumber,
    initialValues?.addressLine1,
    initialValues?.addressLine2,
    initialValues?.city,
    initialValues?.state,
    initialValues?.zipCode,
  ])

  const validate = useMemo(
    () => (v: CustomerFormValues) => {
      const e: Record<string, string> = {}
      if (!v.name || v.name.trim().length < 2) e.name = 'Name must be at least 2 characters'
      if (!v.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Valid email is required'
      if (v.phoneNumber && v.phoneNumber.length > 30) e.phoneNumber = 'Phone number too long'
      if (v.zipCode && v.zipCode.length > 20) e.zipCode = 'Zip code too long'
      return e
    },
    []
  )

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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-zinc-600 mb-1">Name</label>
          <Input
            value={values.name}
            onChange={(e) => setValues((s) => ({ ...s, name: e.target.value }))}
            placeholder="e.g., John Doe"
          />
          {errors.name && <div className="text-xs text-red-600 mt-1">{errors.name}</div>}
        </div>
        <div>
          <label className="block text-xs text-zinc-600 mb-1">Email</label>
          <Input
            value={values.email}
            onChange={(e) => setValues((s) => ({ ...s, email: e.target.value }))}
            placeholder="e.g., john@example.com"
          />
          {errors.email && <div className="text-xs text-red-600 mt-1">{errors.email}</div>}
        </div>
      </div>

      <div>
        <label className="block text-xs text-zinc-600 mb-1">Phone</label>
        <Input
          value={values.phoneNumber ?? ''}
          onChange={(e) => setValues((s) => ({ ...s, phoneNumber: e.target.value }))}
          placeholder="Optional"
        />
        {errors.phoneNumber && <div className="text-xs text-red-600 mt-1">{errors.phoneNumber}</div>}
      </div>

      <div>
        <label className="block text-xs text-zinc-600 mb-1">Address Line 1</label>
        <Input
          value={values.addressLine1 ?? ''}
          onChange={(e) => setValues((s) => ({ ...s, addressLine1: e.target.value }))}
        />
      </div>

      <div>
        <label className="block text-xs text-zinc-600 mb-1">Address Line 2</label>
        <Input
          value={values.addressLine2 ?? ''}
          onChange={(e) => setValues((s) => ({ ...s, addressLine2: e.target.value }))}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-zinc-600 mb-1">City</label>
          <Input value={values.city ?? ''} onChange={(e) => setValues((s) => ({ ...s, city: e.target.value }))} />
        </div>
        <div>
          <label className="block text-xs text-zinc-600 mb-1">State</label>
          <Input value={values.state ?? ''} onChange={(e) => setValues((s) => ({ ...s, state: e.target.value }))} />
        </div>
        <div>
          <label className="block text-xs text-zinc-600 mb-1">Zip</label>
          <Input value={values.zipCode ?? ''} onChange={(e) => setValues((s) => ({ ...s, zipCode: e.target.value }))} />
          {errors.zipCode && <div className="text-xs text-red-600 mt-1">{errors.zipCode}</div>}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button type="submit" disabled={submitting}>{submitting ? submittingText : 'Save'}</Button>
      </div>
    </form>
  )
}
