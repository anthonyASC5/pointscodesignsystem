import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "../../../apps/v4/registry/new-york-v4/ui/combobox"

const frameworks = ["React", "Vue", "Svelte", "Angular", "Solid"]
const meta = {
  title: "UI/Combobox",
  component: ComboboxInput,
  tags: ["autodocs"],
  args: {
    placeholder: "Select a framework",
    "aria-label": "Framework",
    disabled: false,
  },
  render: (args) => (
    <Combobox items={frameworks} disabled={args.disabled}>
      <ComboboxInput {...args} />
      <ComboboxContent>
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
} satisfies Meta<typeof ComboboxInput>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }
