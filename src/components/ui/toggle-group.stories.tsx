import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/toggle-group-demo"
import DisabledExample from "../../../apps/v4/registry/new-york-v4/examples/toggle-group-disabled"
import OutlineExample from "../../../apps/v4/registry/new-york-v4/examples/toggle-group-outline"
import SingleExample from "../../../apps/v4/registry/new-york-v4/examples/toggle-group-single"
import { ToggleGroup } from "../../../apps/v4/registry/new-york-v4/ui/toggle-group"

const meta = {
  title: "UI/ToggleGroup",
  component: ToggleGroup,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof ToggleGroup>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Disabled: Story = { render: () => <DisabledExample /> }
export const Outline: Story = { render: () => <OutlineExample /> }
export const Single: Story = { render: () => <SingleExample /> }
