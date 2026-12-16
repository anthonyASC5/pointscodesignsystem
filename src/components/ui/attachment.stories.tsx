import type { Meta, StoryObj } from "@storybook/react-vite"
import { FileTextIcon, XIcon } from "lucide-react"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "../../../apps/v4/registry/new-york-v4/ui/attachment"

const meta = {
  title: "UI/Attachment",
  component: Attachment,
  tags: ["autodocs"],
  args: { state: "done", size: "default", orientation: "horizontal" },
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>project-brief.pdf</AttachmentTitle>
        <AttachmentDescription>
          {args.state === "error"
            ? "Upload failed. Try again."
            : args.state === "uploading"
              ? "Uploading…"
              : "PDF · 2.4 MB"}
        </AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove attachment">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),
} satisfies Meta<typeof Attachment>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Uploading: Story = { args: { state: "uploading" } }
export const Error: Story = { args: { state: "error" } }
export const Small: Story = { args: { size: "sm" } }
export const Vertical: Story = { args: { orientation: "vertical" } }
