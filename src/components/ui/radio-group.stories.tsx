import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/radio-group-demo"
import { RadioGroup } from "../../../apps/v4/registry/new-york-v4/ui/radio-group"

const meta = {
  title: "UI/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof RadioGroup>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
