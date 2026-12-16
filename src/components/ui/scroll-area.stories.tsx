import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/scroll-area-demo"
import HorizontalExample from "../../../apps/v4/registry/new-york-v4/examples/scroll-area-horizontal-demo"
import { ScrollArea } from "../../../apps/v4/registry/new-york-v4/ui/scroll-area"

const meta = {
  title: "UI/ScrollArea",
  component: ScrollArea,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof ScrollArea>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Horizontal: Story = { render: () => <HorizontalExample /> }
