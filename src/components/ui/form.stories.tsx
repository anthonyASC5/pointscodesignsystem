import { useId } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { useForm } from "react-hook-form"
import { expect, userEvent, within } from "storybook/test"

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../../apps/v4/registry/new-york-v4/ui/form"
import { Button } from "./button"
import { Input } from "./input"

function ProfileForm() {
  const form = useForm({ defaultValues: { username: "" } })
  const statusId = useId()
  return (
    <Form {...form}>
      <form
        className="max-w-sm space-y-6"
        noValidate
        onSubmit={form.handleSubmit(() => undefined)}
      >
        <FormField
          control={form.control}
          name="username"
          rules={{
            required: "Enter a username.",
            minLength: { value: 3, message: "Use at least 3 characters." },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="alex" {...field} />
              </FormControl>
              <FormDescription>
                This is your public display name.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" aria-describedby={statusId}>
          Save profile
        </Button>
        <p id={statusId} role="status" className="text-sm">
          {form.formState.isSubmitSuccessful ? "Profile saved." : ""}
        </p>
      </form>
    </Form>
  )
}
const meta = {
  title: "UI/Form",
  component: ProfileForm,
  tags: ["autodocs"],
} satisfies Meta<typeof ProfileForm>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Validation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole("button", { name: "Save profile" }))
    await expect(await canvas.findByText("Enter a username.")).toBeVisible()
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Username" }),
      "alex"
    )
    await userEvent.click(canvas.getByRole("button", { name: "Save profile" }))
    await expect(await canvas.findByRole("status")).toHaveTextContent(
      "Profile saved."
    )
  },
}
