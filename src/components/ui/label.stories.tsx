import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/label-demo"
import { Label } from "../../../apps/v4/registry/new-york-v4/ui/label"

const meta = {
  title: "UI/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Label>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
