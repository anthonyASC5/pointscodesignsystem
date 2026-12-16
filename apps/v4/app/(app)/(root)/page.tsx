import type { Metadata } from "next"

import { DesignSystem } from "@/components/optivoy/design-system"

export const metadata: Metadata = {
  title: { absolute: "OPTIVOY — Design System" },
  description:
    "The monochrome foundation for OPTIVOY. Brand, typography, tokens, and interactive components built with shadcn/ui.",
}

export default function IndexPage() {
  return <DesignSystem />
}
