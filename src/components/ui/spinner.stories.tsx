import type { Meta, StoryObj } from "@storybook/react-vite"

import ColorExample from "../../../apps/v4/registry/new-york-v4/examples/spinner-color"
import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/spinner-demo"
import SizeExample from "../../../apps/v4/registry/new-york-v4/examples/spinner-size"
import { Spinner } from "../../../apps/v4/registry/new-york-v4/ui/spinner"

const meta = {
  title: "UI/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Spinner>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Size: Story = { render: () => <SizeExample /> }
export const Color: Story = { render: () => <ColorExample /> }
