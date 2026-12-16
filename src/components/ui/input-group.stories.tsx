import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/input-group-demo"
import IconExample from "../../../apps/v4/registry/new-york-v4/examples/input-group-icon"
import TextareaExample from "../../../apps/v4/registry/new-york-v4/examples/input-group-textarea"
import { InputGroup } from "../../../apps/v4/registry/new-york-v4/ui/input-group"

const meta = {
  title: "UI/InputGroup",
  component: InputGroup,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof InputGroup>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Icon: Story = { render: () => <IconExample /> }
export const Textarea: Story = { render: () => <TextareaExample /> }
