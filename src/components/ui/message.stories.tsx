import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Bubble,
  BubbleContent,
} from "../../../apps/v4/registry/new-york-v4/ui/bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "../../../apps/v4/registry/new-york-v4/ui/message"

const meta = {
  title: "UI/Message",
  component: Message,
  tags: ["autodocs"],
  args: { align: "start" },
  render: (args) => (
    <Message {...args}>
      <MessageAvatar>
        <span className="p-2" aria-label="Alex">
          AL
        </span>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>Alex</MessageHeader>
        <Bubble variant="secondary">
          <BubbleContent>
            The updated designs are ready for review.
          </BubbleContent>
        </Bubble>
        <MessageFooter>10:30 AM</MessageFooter>
      </MessageContent>
    </Message>
  ),
} satisfies Meta<typeof Message>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Outgoing: Story = { args: { align: "end" } }
