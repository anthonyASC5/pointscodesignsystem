import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/native-select-demo"
import DisabledExample from "../../../apps/v4/registry/new-york-v4/examples/native-select-disabled"
import GroupsExample from "../../../apps/v4/registry/new-york-v4/examples/native-select-groups"
import InvalidExample from "../../../apps/v4/registry/new-york-v4/examples/native-select-invalid"
import { NativeSelect } from "../../../apps/v4/registry/new-york-v4/ui/native-select"

const meta = {
  title: "UI/NativeSelect",
  component: NativeSelect,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof NativeSelect>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Disabled: Story = { render: () => <DisabledExample /> }
export const Invalid: Story = { render: () => <InvalidExample /> }
export const Groups: Story = { render: () => <GroupsExample /> }
