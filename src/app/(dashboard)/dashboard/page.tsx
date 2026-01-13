import { DashboardHeader } from "@/components/common/layout/header"
import { Button } from "@/components/ui/button"
import { Plus} from "lucide-react"
import { CustomBreadcrumb } from "@/components/common/custom-breadcrumb"

export default function DashboardPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <DashboardHeader title="Dashboard" icon="LayoutDashboard">
                <div className="flex w-full items-center justify-between gap-4">
                    <div className="flex flex-col gap-0.5">
                        <CustomBreadcrumb 
                            items={[
                                { label: "Dashboard" }
                            ]} 
                        />
                        <h1 className="text-2xl font-bold">Dashboard</h1>
                    </div>
                    <Button className="gap-1 font-semibold">
                        <Plus className="h-4 w-4" />
                        Create Package
                    </Button>
                </div>
            </DashboardHeader>
        </div>
    )
}
