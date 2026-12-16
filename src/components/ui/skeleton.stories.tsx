import type { Meta, StoryObj } from "@storybook/react-vite"

import CardExample from "../../../apps/v4/registry/new-york-v4/examples/skeleton-card"
import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/skeleton-demo"
import { Skeleton } from "../../../apps/v4/registry/new-york-v4/ui/skeleton"

const meta = {
  title: "UI/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Skeleton>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Card: Story = { render: () => <CardExample /> }
