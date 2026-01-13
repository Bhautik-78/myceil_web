import { createFileRoute } from '@tanstack/react-router'
import ReleaseDetailsPage from "@/app/(dashboard)/workflow/release/[id]/page";

export const Route = createFileRoute('/_dashboard/workflow/release/$id/')({
  component: ReleaseDetailsPage,
})
