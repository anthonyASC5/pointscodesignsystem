import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/hover-card-demo"
import { HoverCard } from "../../../apps/v4/registry/new-york-v4/ui/hover-card"

const meta = {
  title: "UI/HoverCard",
  component: HoverCard,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof HoverCard>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
