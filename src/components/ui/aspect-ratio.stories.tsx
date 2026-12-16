import type { Meta, StoryObj } from "@storybook/react-vite"

import { AspectRatio } from "../../../apps/v4/registry/new-york-v4/ui/aspect-ratio"

const meta = {
  title: "UI/AspectRatio",
  component: AspectRatio,
  tags: ["autodocs"],
  args: { ratio: 16 / 9 },
  render: (args) => (
    <div className="w-full max-w-lg">
      <AspectRatio
        {...args}
        className="flex items-center justify-center rounded-lg bg-muted text-muted-foreground"
      >
        {args.ratio === 1 ? "1:1" : args.ratio === 4 / 3 ? "4:3" : "16:9"}
      </AspectRatio>
    </div>
  ),
} satisfies Meta<typeof AspectRatio>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Square: Story = { args: { ratio: 1 } }
export const FourByThree: Story = { args: { ratio: 4 / 3 } }
