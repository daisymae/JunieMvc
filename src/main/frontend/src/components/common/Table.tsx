import { PropsWithChildren } from 'react'

export function Table(props: PropsWithChildren) {
  return (
    <div className="overflow-auto border rounded-md">
      <table className="w-full text-sm">
        {props.children}
      </table>
    </div>
  )
}

export function THead(props: PropsWithChildren) {
  return (
    <thead className="bg-zinc-50 text-left">
      {props.children}
    </thead>
  )
}

export function TBody(props: PropsWithChildren) {
  return (
    <tbody className="divide-y">
      {props.children}
    </tbody>
  )
}

export function TR(props: PropsWithChildren) {
  return (
    <tr className="hover:bg-zinc-50">
      {props.children}
    </tr>
  )
}

export function TH(props: PropsWithChildren) {
  return (
    <th className="px-3 py-2 font-medium">
      {props.children}
    </th>
  )
}

export function TD(props: PropsWithChildren) {
  return (
    <td className="px-3 py-2">
      {props.children}
    </td>
  )
}

export default Table
