'use client';
import { AppHeader } from "@/components/app-header";
import { EditorPanel } from "@/components/workspace/editor-panel";
import { SimulationPanel } from "@/components/workspace/simulation-panel";
import { DashboardPanel } from "@/components/workspace/dashboard-panel";
import { OptimizerPanel } from "@/components/workspace/optimizer-panel";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Terminal } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-sans">
      <AppHeader />
      <main className="flex-1 grid grid-cols-[1fr_2fr_1fr] grid-rows-[2fr_1fr] gap-2 p-2">
        <div className="col-span-1 row-span-2">
          <EditorPanel />
        </div>
        <div className="col-span-1 row-span-1">
          <SimulationPanel />
        </div>
        <div className="col-span-1 row-span-2">
          <OptimizerPanel />
        </div>
        <div className="col-span-1 row-span-1">
          <DashboardPanel />
        </div>
        <div className="col-span-3 row-span-1 border-t-2 border-border pt-2">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
              <Terminal size={16} />
              <h3 className="font-semibold">Console: Logs</h3>
            </CardHeader>
            <CardContent>
              <div className="bg-black p-4 font-mono text-sm overflow-auto h-full text-white rounded-md">
                <p>&gt; Simulation started...</p>
                <p>&gt; Optimizer NES: Gen 42, best = 0.87</p>
                <p className="text-orange-400">&gt; Warning: step size too small</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
