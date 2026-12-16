import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Bubble,
  BubbleContent,
  BubbleReactions,
} from "../../../apps/v4/registry/new-york-v4/ui/bubble"

const meta = {
  title: "UI/Bubble",
  component: Bubble,
  tags: ["autodocs"],
  args: { variant: "default", align: "start" },
  render: (args) => (
    <Bubble {...args}>
      <BubbleContent>Let’s get your project ready for launch.</BubbleContent>
    </Bubble>
  ),
} satisfies Meta<typeof Bubble>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Secondary: Story = { args: { variant: "secondary" } }
export const Outline: Story = { args: { variant: "outline" } }
export const Muted: Story = { args: { variant: "muted" } }
export const Destructive: Story = { args: { variant: "destructive" } }
export const Outgoing: Story = { args: { align: "end" } }
export const WithReaction: Story = {
  render: (args) => (
    <Bubble {...args}>
      <BubbleContent>Ready to ship!</BubbleContent>
      <BubbleReactions>
        <span aria-label="Two thumbs up reactions">👍 2</span>
      </BubbleReactions>
    </Bubble>
  ),
}
