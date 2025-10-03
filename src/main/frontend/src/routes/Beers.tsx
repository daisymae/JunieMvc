import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import Loading from '../components/common/Loading'
import EmptyState from '../components/common/EmptyState'
import Table, { TBody, TD, TH, THead, TR } from '../components/common/Table'
import Pagination from '../components/common/Pagination'
import useBeers from '../hooks/useBeers'
import { Beer, deleteBeer, patchBeer } from '../services/beers'
import ConfirmDialog from '../components/common/ConfirmDialog'
import PatchBeerDialog from '../components/beers/PatchBeerDialog'

export default function Beers() {
  const navigate = useNavigate()
  const { data, loading, error, page, size, beerName, beerStyle, setPage, setBeerName, setBeerStyle, refetch } = useBeers({ size: 10 })
  const [confirm, setConfirm] = useState<{ open: boolean; beer?: Beer }>({ open: false })
  const [patchState, setPatchState] = useState<{ open: boolean; beer?: Beer }>({ open: false })

  const total = data?.totalElements ?? 0
  const rows = data?.content ?? []

  const onDelete = async () => {
    if (!confirm.beer?.id) return
    try {
      await deleteBeer(confirm.beer.id)
      setConfirm({ open: false })
      await refetch()
    } catch (e) {
      // handled by interceptor
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Beers</h2>
        <Button onClick={() => navigate('/beers/new')}>New Beer</Button>
      </div>

      <div className="flex items-end gap-2">
        <div className="flex-1">
          <label className="block text-xs text-zinc-600 mb-1">Name</label>
          <Input value={beerName} onChange={(e) => { setPage(0); setBeerName(e.target.value) }} placeholder="Search name" />
        </div>
        <div className="flex-1">
          <label className="block text-xs text-zinc-600 mb-1">Style</label>
          <Input value={beerStyle} onChange={(e) => { setPage(0); setBeerStyle(e.target.value) }} placeholder="Search style" />
        </div>
      </div>

      {loading && <Loading />}
      {error && <div className="text-sm text-red-600">{String(error.message)}</div>}

      {!loading && rows.length === 0 && <EmptyState title="No beers" description="Try adjusting filters." />}

      {rows.length > 0 && (
        <>
          <Table>
            <THead>
              <TR>
                <TH>Name</TH>
                <TH>Style</TH>
                <TH>Price</TH>
                <TH>Qty</TH>
                <TH>Actions</TH>
              </TR>
            </THead>
            <TBody>
              {rows.map((b) => (
                <TR key={b.id ?? b.beerName}>
                  <TD>{b.beerName}</TD>
                  <TD>{b.beerStyle}</TD>
                  <TD>{b.price?.toFixed(2)}</TD>
                  <TD>{b.quantityOnHand ?? 0}</TD>
                  <TD>
                    <div className="flex items-center gap-2">
                      {b.id && <Link className="text-blue-600 underline" to={`/beers/${b.id}`}>View</Link>}
                      {b.id && <button className="text-green-700 underline" onClick={() => navigate(`/beers/${b.id}/edit`)}>Edit</button>}
                      {b.id && <button className="text-amber-700 underline" onClick={() => setPatchState({ open: true, beer: b })}>Patch</button>}
                      {b.id && <button className="text-red-600 underline" onClick={() => setConfirm({ open: true, beer: b })}>Delete</button>}
                    </div>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>

          <Pagination page={page} size={size} totalElements={total} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={confirm.open}
        title="Delete beer?"
        message={`Are you sure you want to delete "${confirm.beer?.beerName}"? This cannot be undone.`}
        onCancel={() => setConfirm({ open: false })}
        onConfirm={onDelete}
      />

      <PatchBeerDialog
        open={patchState.open}
        beer={patchState.beer}
        onClose={() => setPatchState({ open: false })}
        onPatch={async (p) => {
          if (!patchState.beer?.id) return
          try {
            await patchBeer(patchState.beer.id, p)
            await refetch()
          } catch (e) {
            // handled by interceptor
          }
        }}
      />
    </div>
  )
}
