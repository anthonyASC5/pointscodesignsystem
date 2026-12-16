import type { Meta, StoryObj } from "@storybook/react-vite"
import { HomeIcon, InboxIcon, SettingsIcon } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "../../../apps/v4/registry/new-york-v4/ui/sidebar"

const meta = {
  title: "UI/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: { collapsible: "icon" },
  render: (args) => (
    <SidebarProvider className="min-h-[480px]">
      <Sidebar {...args}>
        <SidebarHeader>
          <p className="p-2 font-semibold group-data-[collapsible=icon]:hidden">
            Workspace
          </p>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {[
                  { label: "Home", icon: HomeIcon },
                  { label: "Inbox", icon: InboxIcon },
                  { label: "Settings", icon: SettingsIcon },
                ].map(({ label, icon: Icon }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton
                      tooltip={label}
                      isActive={label === "Home"}
                      asChild
                    >
                      <a href={`#${label.toLowerCase()}`}>
                        <Icon />
                        <span>{label}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <p className="p-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
            Alex’s workspace
          </p>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center gap-2 border-b p-4">
          <SidebarTrigger />
          <span>Home</span>
        </header>
        <main className="p-6">
          <h1 className="text-xl font-semibold">Welcome back</h1>
          <p className="mt-2 text-muted-foreground">
            Use the sidebar to explore your workspace.
          </p>
        </main>
      </SidebarInset>
    </SidebarProvider>
  ),
} satisfies Meta<typeof Sidebar>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Offcanvas: Story = { args: { collapsible: "offcanvas" } }
export const Inset: Story = { args: { variant: "inset" } }
