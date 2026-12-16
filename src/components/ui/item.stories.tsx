import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/item-demo"
import SizeExample from "../../../apps/v4/registry/new-york-v4/examples/item-size"
import VariantExample from "../../../apps/v4/registry/new-york-v4/examples/item-variant"
import { Item } from "../../../apps/v4/registry/new-york-v4/ui/item"

const meta = {
  title: "UI/Item",
  component: Item,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Item>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Variant: Story = { render: () => <VariantExample /> }
export const Size: Story = { render: () => <SizeExample /> }
