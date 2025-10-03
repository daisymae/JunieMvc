import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'

export default function IndexRoute() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Welcome</h2>
        <p className="text-sm text-zinc-600">React + Vite + Tailwind is configured. Below are shadcn-style primitives.</p>
      </div>
      <div className="flex items-center gap-2">
        <Input placeholder="Type here" />
        <Button>Click me</Button>
      </div>
    </div>
  )
}
