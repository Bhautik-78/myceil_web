import { createFileRoute } from '@tanstack/react-router'
import AnalyzeComparisonPage from "@/app/(dashboard)/workflow/release/[id]/analyze-comparison/page";

export const Route = createFileRoute('/_dashboard/workflow/release/$id/analyze-comparison')({
  component: AnalyzeComparisonPage,
})
