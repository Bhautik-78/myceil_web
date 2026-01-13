import { createFileRoute } from '@tanstack/react-router'
import ComparePackagePage from "@/app/(dashboard)/workflow/package/[id]/compare-package/page";

export const Route = createFileRoute('/_dashboard/workflow/package/$id/compare-package')({
  component: ComparePackagePage,
})
