import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/select-demo"
import ScrollableExample from "../../../apps/v4/registry/new-york-v4/examples/select-scrollable"
import { Select } from "../../../apps/v4/registry/new-york-v4/ui/select"

const meta = {
  title: "UI/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Select>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Scrollable: Story = { render: () => <ScrollableExample /> }
