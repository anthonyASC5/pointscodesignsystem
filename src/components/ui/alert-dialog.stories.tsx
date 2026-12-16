import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/alert-dialog-demo"
import { AlertDialog } from "../../../apps/v4/registry/new-york-v4/ui/alert-dialog"

const meta = {
  title: "UI/AlertDialog",
  component: AlertDialog,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof AlertDialog>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
