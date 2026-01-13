import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Sidebar from "@/components/common/layout/sidebar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full flex-col items-center justify-between py-6 px-6 bg-white sm:items-start">
        <SidebarProvider defaultOpen={true}>
          <Sidebar />
          <SidebarInset>
            <div className="w-full max-w-2xl rounded-lg border-2 border-dashed border-zinc-200 p-6 text-center">
              <Image
          className=""
          src="/img/logo.png"
          alt="ZenOps logo"
          width={200}
          height={50}
          priority
        />
              <h1 className="mt-6 text-2xl font-semibold text-zinc-800">
                Welcome to the Dashboard
              </h1>
              <p className="mt-2 text-zinc-600">
                This is the main area of your dashboard layout.
              </p>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </main>
    </div>
  );
}
