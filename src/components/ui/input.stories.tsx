import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"

import { Input } from "./input"

const meta = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    placeholder: "Enter your email",
    "aria-label": "Email address",
    className: "max-w-sm",
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("textbox", {
      name: "Email address",
    })
    await userEvent.clear(input)
    await userEvent.type(input, "alex@example.com")
    await expect(input).toHaveValue("alex@example.com")
  },
}
export const Disabled: Story = { args: { disabled: true } }
export const WithValue: Story = { args: { defaultValue: "alex@example.com" } }
export const Invalid: Story = {
  args: { "aria-invalid": true, defaultValue: "invalid email" },
}
export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter your password",
    "aria-label": "Password",
  },
}
export const File: Story = {
  args: { type: "file", "aria-label": "Upload a file" },
}
