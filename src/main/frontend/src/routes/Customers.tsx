import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Loading from '../components/common/Loading'
import EmptyState from '../components/common/EmptyState'
import Table, { TBody, TD, TH, THead, TR } from '../components/common/Table'
import ConfirmDialog from '../components/common/ConfirmDialog'
import { Button } from '../components/ui/button'
import { Customer, deleteCustomer, listCustomers } from '../services/customers'

export default function Customers() {
  const navigate = useNavigate()
  const [rows, setRows] = useState<Customer[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [confirm, setConfirm] = useState<{ open: boolean; customer?: Customer }>({ open: false })

  const load = async () => {
    try {
      setLoading(true)
      const data = await listCustomers()
      setRows(data)
    } catch (e: any) {
      setError(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const onDelete = async () => {
    if (!confirm.customer?.id) return
    try {
      await deleteCustomer(confirm.customer.id)
      setConfirm({ open: false })
      await load()
    } catch (e) {
      // handled globally
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Customers</h2>
        <Button onClick={() => navigate('/customers/new')}>New Customer</Button>
      </div>

      {loading && <Loading />}
      {error && <div className="text-sm text-red-600">{String(error.message)}</div>}

      {!loading && rows.length === 0 && (
        <EmptyState title="No customers" description="Create your first customer." />
      )}

      {rows.length > 0 && (
        <Table>
          <THead>
            <TR>
              <TH>Name</TH>
              <TH>Email</TH>
              <TH>Phone</TH>
              <TH>Actions</TH>
            </TR>
          </THead>
          <TBody>
            {rows.map((c) => (
              <TR key={c.id ?? c.email}>
                <TD>{c.name}</TD>
                <TD>{c.email}</TD>
                <TD>{c.phoneNumber ?? '-'}</TD>
                <TD>
                  <div className="flex items-center gap-2">
                    {c.id && <Link className="text-blue-600 underline" to={`/customers/${c.id}`}>View</Link>}
                    {c.id && <button className="text-green-700 underline" onClick={() => navigate(`/customers/${c.id}/edit`)}>Edit</button>}
                    {c.id && <button className="text-red-600 underline" onClick={() => setConfirm({ open: true, customer: c })}>Delete</button>}
                  </div>
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      )}

      <ConfirmDialog
        open={confirm.open}
        title="Delete customer?"
        message={`Are you sure you want to delete \"${confirm.customer?.name}\"? This cannot be undone.`}
        onCancel={() => setConfirm({ open: false })}
        onConfirm={onDelete}
      />
    </div>
  )
}
