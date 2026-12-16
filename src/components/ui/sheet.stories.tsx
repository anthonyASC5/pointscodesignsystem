import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/sheet-demo"
import SideExample from "../../../apps/v4/registry/new-york-v4/examples/sheet-side"
import { Sheet } from "../../../apps/v4/registry/new-york-v4/ui/sheet"

const meta = {
  title: "UI/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Sheet>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Side: Story = { render: () => <SideExample /> }
