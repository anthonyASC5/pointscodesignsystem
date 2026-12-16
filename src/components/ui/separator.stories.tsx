import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/separator-demo"
import { Separator } from "../../../apps/v4/registry/new-york-v4/ui/separator"

const meta = {
  title: "UI/Separator",
  component: Separator,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Separator>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
