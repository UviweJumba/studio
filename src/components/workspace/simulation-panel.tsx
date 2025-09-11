import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, StepForward, Package } from "lucide-react";
import { Slider } from "@/components/ui/slider";

export function SimulationPanel() {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            <CardTitle className="text-lg">Simulation</CardTitle>
        </div>
        <CardDescription>2D/3D interactive environment</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center flex-1 bg-background rounded-md m-6 mt-0">
        <p className="text-sm text-muted-foreground">Simulation Viewport</p>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <div className="flex items-center justify-center w-full gap-2">
          <Button variant="outline" size="icon">
            <Play className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Pause className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon">
            <StepForward className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex items-center w-full gap-4">
            <span className="text-xs text-muted-foreground">0:00</span>
            <Slider defaultValue={[33]} max={100} step={1} />
            <span className="text-xs text-muted-foreground">1:30</span>
        </div>
      </CardFooter>
    </Card>
  );
}
