import { createFileRoute } from '@tanstack/react-router'
import PackageDetailPage from "@/app/(dashboard)/workflow/package/[id]/page";

export const Route = createFileRoute('/_dashboard/workflow/package/$id/')({
  component: PackageDetailPage,
})
