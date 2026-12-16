import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/toggle-demo"
import DisabledExample from "../../../apps/v4/registry/new-york-v4/examples/toggle-disabled"
import LgExample from "../../../apps/v4/registry/new-york-v4/examples/toggle-lg"
import OutlineExample from "../../../apps/v4/registry/new-york-v4/examples/toggle-outline"
import SmExample from "../../../apps/v4/registry/new-york-v4/examples/toggle-sm"
import { Toggle } from "../../../apps/v4/registry/new-york-v4/ui/toggle"

const meta = {
  title: "UI/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Toggle>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Disabled: Story = { render: () => <DisabledExample /> }
export const Outline: Story = { render: () => <OutlineExample /> }
export const Sm: Story = { render: () => <SmExample /> }
export const Lg: Story = { render: () => <LgExample /> }
