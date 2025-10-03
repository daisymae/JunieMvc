export default function Loading({ message = 'Loading...' }: { message?: string }) {
  return (
    <div className="py-10 text-center text-sm text-zinc-600" role="status" aria-live="polite">
      {message}
    </div>
  )
}
