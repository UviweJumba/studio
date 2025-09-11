import { AppHeader } from "@/components/app-header";
import { EditorPanel } from "@/components/workspace/editor-panel";
import { SimulationPanel } from "@/components/workspace/simulation-panel";
import { DashboardPanel } from "@/components/workspace/dashboard-panel";
import { OptimizerPanel } from "@/components/workspace/optimizer-panel";

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      <AppHeader />
      <main className="flex-1 p-4 overflow-auto">
        <div className="grid h-full min-h-[800px] grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2">
          <div className="h-full md:col-span-2 md:row-span-2">
            <EditorPanel />
          </div>
          <div className="h-full md:col-span-2 md:row-span-1">
            <SimulationPanel />
          </div>
          <div className="h-full md:col-span-1 md:row-span-1">
            <OptimizerPanel />
          </div>
          <div className="h-full md:col-span-1 md:row-span-1">
            <DashboardPanel />
          </div>
        </div>
      </main>
    </div>
  );
}
