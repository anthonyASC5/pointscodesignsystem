import type { Meta, StoryObj } from "@storybook/react-vite"
import { toast } from "sonner"

import { Toaster } from "../../../apps/v4/registry/new-york-v4/ui/sonner"
import { Button } from "./button"

const meta = {
  title: "UI/Sonner",
  component: Toaster,
  tags: ["autodocs"],
  args: { position: "bottom-right", theme: "light" },
  render: (args) => (
    <>
      <Toaster {...args} />
      <Button
        variant="outline"
        onClick={() =>
          toast("Project created", {
            description: "Your team can start collaborating.",
          })
        }
      >
        Show toast
      </Button>
    </>
  ),
} satisfies Meta<typeof Toaster>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Types: Story = {
  render: (args) => (
    <>
      <Toaster {...args} richColors />
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={() => toast.success("Changes saved")}
        >
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.error("Unable to save changes")}
        >
          Error
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.warning("Your session is expiring")}
        >
          Warning
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.info("A new update is available")}
        >
          Info
        </Button>
      </div>
    </>
  ),
}
