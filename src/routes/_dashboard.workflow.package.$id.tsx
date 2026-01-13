import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_dashboard/workflow/package/$id')({
  component: () => <Outlet />,
})
