import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/carousel-demo"
import OrientationExample from "../../../apps/v4/registry/new-york-v4/examples/carousel-orientation"
import SizeExample from "../../../apps/v4/registry/new-york-v4/examples/carousel-size"
import { Carousel } from "../../../apps/v4/registry/new-york-v4/ui/carousel"

const meta = {
  title: "UI/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Carousel>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Orientation: Story = { render: () => <OrientationExample /> }
export const Size: Story = { render: () => <SizeExample /> }
