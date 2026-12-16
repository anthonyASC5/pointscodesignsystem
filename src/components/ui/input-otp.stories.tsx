import type { Meta, StoryObj } from "@storybook/react-vite"

import ControlledExample from "../../../apps/v4/registry/new-york-v4/examples/input-otp-controlled"
import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/input-otp-demo"
import SeparatorExample from "../../../apps/v4/registry/new-york-v4/examples/input-otp-separator"
import { InputOTP } from "../../../apps/v4/registry/new-york-v4/ui/input-otp"

const meta = {
  title: "UI/InputOTP",
  component: InputOTP,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof InputOTP>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const Separator: Story = { render: () => <SeparatorExample /> }
export const Controlled: Story = { render: () => <ControlledExample /> }
