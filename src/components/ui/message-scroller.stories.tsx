import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Bubble,
  BubbleContent,
} from "../../../apps/v4/registry/new-york-v4/ui/bubble"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "../../../apps/v4/registry/new-york-v4/ui/message-scroller"

const meta = {
  title: "UI/MessageScroller",
  component: MessageScroller,
  tags: ["autodocs"],
  render: () => (
    <MessageScrollerProvider>
      <MessageScroller className="h-96 rounded-lg border">
        <MessageScrollerViewport aria-label="Conversation">
          <MessageScrollerContent className="p-4">
            {Array.from({ length: 20 }, (_, index) => (
              <MessageScrollerItem key={index} messageId={`message-${index}`}>
                <Bubble
                  align={index % 2 ? "end" : "start"}
                  variant={index % 2 ? "default" : "secondary"}
                >
                  <BubbleContent>
                    Message {index + 1}:{" "}
                    {index % 2
                      ? "Thanks, I’ll review it now."
                      : "Here is the latest project update."}
                  </BubbleContent>
                </Bubble>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton direction="start" />
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
} satisfies Meta<typeof MessageScroller>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
