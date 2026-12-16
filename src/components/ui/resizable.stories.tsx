import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/resizable-demo"
import DemoWithHandleExample from "../../../apps/v4/registry/new-york-v4/examples/resizable-demo-with-handle"
import VerticalExample from "../../../apps/v4/registry/new-york-v4/examples/resizable-vertical"
import { ResizablePanelGroup } from "../../../apps/v4/registry/new-york-v4/ui/resizable"

const meta = {
  title: "UI/Resizable",
  component: ResizablePanelGroup,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof ResizablePanelGroup>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Vertical: Story = { render: () => <VerticalExample /> }
export const DemoWithHandle: Story = { render: () => <DemoWithHandleExample /> }
