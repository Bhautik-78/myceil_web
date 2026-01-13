import { createFileRoute } from '@tanstack/react-router'
import TakeSnapshotPage from "@/app/(dashboard)/workflow/package/[id]/snapshot/page";

export const Route = createFileRoute('/_dashboard/workflow/package/$id/snapshot')({
  component: TakeSnapshotPage,
})
