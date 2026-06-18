import { CommandRail } from "@/components/command-rail"
import { CommandBar } from "@/components/app-header"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full min-h-0 flex-1">
      <CommandRail />
      <div className="flex flex-1 flex-col min-w-0 ml-[68px]">
        <CommandBar />
        <main className="flex-1 overflow-y-auto px-6 py-5">
          <div className="mx-auto max-w-[1280px]">{children}</div>
        </main>
      </div>
    </div>
  )
}
