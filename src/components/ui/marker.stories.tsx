import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Marker,
  MarkerContent,
} from "../../../apps/v4/registry/new-york-v4/ui/marker"

const meta = {
  title: "UI/Marker",
  component: Marker,
  tags: ["autodocs"],
  args: { variant: "default" },
  render: (args) => (
    <Marker {...args}>
      <MarkerContent>Today</MarkerContent>
    </Marker>
  ),
} satisfies Meta<typeof Marker>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Separator: Story = { args: { variant: "separator" } }
export const Border: Story = { args: { variant: "border" } }
