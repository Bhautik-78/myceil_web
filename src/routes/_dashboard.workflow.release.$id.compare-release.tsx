import { createFileRoute } from '@tanstack/react-router'
import CompareReleasePage from "@/app/(dashboard)/workflow/release/[id]/compare-release/page";

export const Route = createFileRoute('/_dashboard/workflow/release/$id/compare-release')({
  component: CompareReleasePage,
})
