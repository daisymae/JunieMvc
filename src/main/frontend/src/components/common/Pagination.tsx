type Props = {
  page: number // 0-based
  size: number
  totalElements: number
  onPageChange: (page: number) => void
}

export default function Pagination({ page, size, totalElements, onPageChange }: Props) {
  const totalPages = Math.max(1, Math.ceil(totalElements / size))
  const canPrev = page > 0
  const canNext = page + 1 < totalPages

  return (
    <div className="flex items-center justify-between text-sm">
      <div>
        Page {page + 1} of {totalPages} — {totalElements} items
      </div>
      <div className="flex items-center gap-2">
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => onPageChange(0)}
          disabled={!canPrev}
        >
          First
        </button>
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => onPageChange(page - 1)}
          disabled={!canPrev}
        >
          Prev
        </button>
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => onPageChange(page + 1)}
          disabled={!canNext}
        >
          Next
        </button>
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => onPageChange(totalPages - 1)}
          disabled={!canNext}
        >
          Last
        </button>
      </div>
    </div>
  )
}
