import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/checkbox-demo"
import DisabledExample from "../../../apps/v4/registry/new-york-v4/examples/checkbox-disabled"
import WithTextExample from "../../../apps/v4/registry/new-york-v4/examples/checkbox-with-text"
import { Checkbox } from "../../../apps/v4/registry/new-york-v4/ui/checkbox"

const meta = {
  title: "UI/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Checkbox>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Disabled: Story = { render: () => <DisabledExample /> }
export const WithText: Story = { render: () => <WithTextExample /> }
