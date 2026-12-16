import type { Meta, StoryObj } from "@storybook/react-vite"

import CheckboxExample from "../../../apps/v4/registry/new-york-v4/examples/field-checkbox"
import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/field-demo"
import RadioExample from "../../../apps/v4/registry/new-york-v4/examples/field-radio"
import SwitchExample from "../../../apps/v4/registry/new-york-v4/examples/field-switch"
import { Field } from "../../../apps/v4/registry/new-york-v4/ui/field"

const meta = {
  title: "UI/Field",
  component: Field,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Field>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Checkbox: Story = { render: () => <CheckboxExample /> }
export const Radio: Story = { render: () => <RadioExample /> }
export const Switch: Story = { render: () => <SwitchExample /> }
