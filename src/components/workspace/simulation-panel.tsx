import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, StepForward, Package } from "lucide-react";
import { Slider } from "@/components/ui/slider";

export function SimulationPanel() {
  return (
    <Card className="flex flex-col h-full bg-card/80">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            <CardTitle className="text-lg">Simulation</CardTitle>
        </div>
        <CardDescription>2D/3D interactive environment</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center flex-1 bg-background rounded-md m-6 mt-0">
        <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-3xl font-bold">3D</span>
            </div>
            <p className="text-muted-foreground">Robot/structure displayed in 3D space</p>
            <p className="text-muted-foreground/70 text-sm">Overlays: velocity vectors, forces, metrics</p>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <div className="flex items-center justify-center w-full gap-2">
          <Button variant="secondary" >
            <Play className="w-4 h-4" />
          </Button>
          <Button variant="secondary" >
            <Pause className="w-4 h-4" />
          </Button>
          <Button variant="secondary" >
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
