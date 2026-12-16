import type { Meta, StoryObj } from "@storybook/react-vite"

import DefaultExample from "../../../apps/v4/registry/new-york-v4/examples/chart-bar-demo"
import BarLegendExample from "../../../apps/v4/registry/new-york-v4/examples/chart-bar-demo-legend"
import BarTooltipExample from "../../../apps/v4/registry/new-york-v4/examples/chart-bar-demo-tooltip"
import { ChartContainer } from "../../../apps/v4/registry/new-york-v4/ui/chart"

const meta = {
  title: "UI/Chart",
  component: ChartContainer,
  tags: ["autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof ChartContainer>

export default meta
// These examples compose the component with its required children and state.
type Story = StoryObj

export const Default: Story = { render: () => <DefaultExample /> }
export const BarTooltip: Story = { render: () => <BarTooltipExample /> }
export const BarLegend: Story = { render: () => <BarLegendExample /> }
