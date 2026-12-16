import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/alert-demo"
import DestructiveExample from "../../../apps/v4/registry/new-york-v4/examples/alert-destructive"
import { Alert } from "../../../apps/v4/registry/new-york-v4/ui/alert"

const meta = {
  title: "UI/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Alert>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Destructive: Story = { render: () => <DestructiveExample /> }
