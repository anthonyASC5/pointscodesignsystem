import type { Meta, StoryObj } from "@storybook/react-vite"

import CardWithForm from "../../../apps/v4/registry/new-york-v4/examples/card-with-form"
import { Button } from "./button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card"

const meta = {
  title: "UI/Card",
  component: Card,
  subcomponents: {
    CardHeader,
    CardTitle,
    CardDescription,
    CardAction,
    CardContent,
    CardFooter,
  },
  tags: ["autodocs"],
  args: { className: "w-full max-w-sm" },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Project overview</CardTitle>
        <CardDescription>Everything you need to get started.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Your project is ready. Invite your team to start collaborating.</p>
      </CardContent>
      <CardFooter>
        <Button>Continue</Button>
      </CardFooter>
    </Card>
  ),
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ContentOnly: Story = {
  render: (args) => (
    <Card {...args}>
      <CardContent>A simple card for standalone content.</CardContent>
    </Card>
  ),
}
export const WithForm: Story = { render: () => <CardWithForm /> }
