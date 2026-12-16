import type { Meta, StoryObj } from "@storybook/react-vite"

import CheckboxesExample from "../../../apps/v4/registry/new-york-v4/examples/dropdown-menu-checkboxes"
import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/dropdown-menu-demo"
import RadioGroupExample from "../../../apps/v4/registry/new-york-v4/examples/dropdown-menu-radio-group"
import { DropdownMenu } from "../../../apps/v4/registry/new-york-v4/ui/dropdown-menu"

const meta = {
  title: "UI/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof DropdownMenu>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Checkboxes: Story = { render: () => <CheckboxesExample /> }
export const RadioGroup: Story = { render: () => <RadioGroupExample /> }
