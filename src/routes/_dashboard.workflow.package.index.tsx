import { createFileRoute } from '@tanstack/react-router'
import PackageIndexPage from "@/app/(dashboard)/workflow/package/page";

export const Route = createFileRoute('/_dashboard/workflow/package/')({
  component: PackageIndexPage,
})
