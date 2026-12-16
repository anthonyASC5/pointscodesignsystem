import { AppShell } from "@/components/optivoy/app-shell"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell header={<SiteHeader />} footer={<SiteFooter />}>
      {children}
    </AppShell>
  )
}
