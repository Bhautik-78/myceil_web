import { createFileRoute } from '@tanstack/react-router'
import ReleaseIndexPage from "@/app/(dashboard)/workflow/release/page";

export const Route = createFileRoute('/_dashboard/workflow/release/')({
  component: ReleaseIndexPage,
})
