import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/empty-demo"
import IconExample from "../../../apps/v4/registry/new-york-v4/examples/empty-icon"
import OutlineExample from "../../../apps/v4/registry/new-york-v4/examples/empty-outline"
import { Empty } from "../../../apps/v4/registry/new-york-v4/ui/empty"

const meta = {
  title: "UI/Empty",
  component: Empty,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Empty>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Outline: Story = { render: () => <OutlineExample /> }
export const Icon: Story = { render: () => <IconExample /> }
