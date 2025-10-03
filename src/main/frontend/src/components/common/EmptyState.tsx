export default function EmptyState({ title = 'Nothing here', description }: { title?: string; description?: string }) {
  return (
    <div className="py-10 text-center text-zinc-600">
      <div className="text-base font-medium">{title}</div>
      {description ? <div className="text-sm mt-1">{description}</div> : null}
    </div>
  )
}
