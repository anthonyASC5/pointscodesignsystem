"use client"

import { usePathname } from "next/navigation"

export function AppShell({
  children,
  header,
  footer,
}: {
  children: React.ReactNode
  header: React.ReactNode
  footer: React.ReactNode
}) {
  const pathname = usePathname()
  if (pathname === "/") return <>{children}</>
  return (
    <div
      data-slot="layout"
      className="group/layout relative z-10 flex min-h-svh flex-col bg-background has-data-[slot=designer]:h-svh has-data-[slot=designer]:overflow-hidden"
    >
      {header}
      <main className="flex min-h-0 flex-1 flex-col">{children}</main>
      {footer}
    </div>
  )
}
