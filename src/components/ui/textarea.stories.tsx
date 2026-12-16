import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/textarea-demo"
import DisabledExample from "../../../apps/v4/registry/new-york-v4/examples/textarea-disabled"
import WithTextExample from "../../../apps/v4/registry/new-york-v4/examples/textarea-with-text"
import { Textarea } from "../../../apps/v4/registry/new-york-v4/ui/textarea"

const meta = {
  title: "UI/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Textarea>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Disabled: Story = { render: () => <DisabledExample /> }
export const WithText: Story = { render: () => <WithTextExample /> }
