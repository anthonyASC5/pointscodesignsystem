import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/button-group-demo"
import OrientationExample from "../../../apps/v4/registry/new-york-v4/examples/button-group-orientation"
import SplitExample from "../../../apps/v4/registry/new-york-v4/examples/button-group-split"
import { ButtonGroup } from "../../../apps/v4/registry/new-york-v4/ui/button-group"

const meta = {
  title: "UI/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof ButtonGroup>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Orientation: Story = { render: () => <OrientationExample /> }
export const Split: Story = { render: () => <SplitExample /> }
