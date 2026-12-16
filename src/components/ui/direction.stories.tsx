import type { Meta, StoryObj } from "@storybook/react-vite"

import { DirectionProvider } from "../../../apps/v4/registry/new-york-v4/ui/direction"
import { Label } from "../../../apps/v4/registry/new-york-v4/ui/label"
import {
  RadioGroup,
  RadioGroupItem,
} from "../../../apps/v4/registry/new-york-v4/ui/radio-group"

const meta = {
  title: "UI/Direction",
  component: DirectionProvider,
  tags: ["autodocs"],
  args: { dir: "ltr" },
  render: (args) => (
    <DirectionProvider {...args}>
      <div dir={args.dir}>
        <p className="mb-4 text-sm">
          {args.dir === "rtl" ? "اختر خطة" : "Choose a plan"}
        </p>
        <RadioGroup
          defaultValue="standard"
          aria-label="Plan"
          className="flex gap-6"
        >
          {["standard", "premium"].map((value) => (
            <Label key={value} className="flex items-center gap-2">
              <RadioGroupItem value={value} />
              {value === "standard" ? "Standard" : "Premium"}
            </Label>
          ))}
        </RadioGroup>
      </div>
    </DirectionProvider>
  ),
} satisfies Meta<typeof DirectionProvider>
export default meta
type Story = StoryObj<typeof meta>
export const LeftToRight: Story = {}
export const RightToLeft: Story = { args: { dir: "rtl" } }
