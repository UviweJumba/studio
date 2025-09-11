import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileCode, Plus, X } from "lucide-react";
import { Button } from "../ui/button";

const kslExample = `struct Quadruped {
  // Robot structure definition
  base: Box(0.5, 0.3, 0.2);
  leg1: Leg(base, 0.2, 0.1);
  leg2: Leg(base, -0.2, 0.1);
  // ... more components
}

// Kinematic constraints
constraint base_fixed {
  fixed(base, 0, 0, 0);
}`;

const dblExample = `
(dynamic_behavior
  (controller
    (name "pid_controller")
    (type "PID")
    (target "joint1")
    (gains (kp 10.0) (ki 0.1) (kd 1.0))
  )
  (actuator
    (name "motor1")
    (type "motor")
    (joint "joint1")
    (max_torque 100.0)
  )
)
`;

export function EditorPanel() {
  return (
    <Card className="flex flex-col h-full bg-card/80">
      <CardHeader className="flex flex-row items-center justify-between p-2 border-b">
        <Tabs defaultValue="ksl" className="flex-1">
          <TabsList className="bg-transparent rounded-none p-0 h-auto">
            <TabsTrigger value="ksl" className="data-[state=active]:shadow-none data-[state=active]:bg-accent/50 data-[state=active]:text-foreground rounded-none text-xs h-auto p-2 border-r">
                <FileCode className="w-4 h-4 mr-2"/>
                structure.ksl
                <Button variant="ghost" size="icon" className="w-5 h-5 ml-2"><X className="w-3 h-3"/></Button>
            </TabsTrigger>
            <TabsTrigger value="dbl" className="data-[state=active]:shadow-none data-[state=active]:bg-accent/50 data-[state=active]:text-foreground rounded-none text-xs h-auto p-2 border-r">
                <FileCode className="w-4 h-4 mr-2"/>
                dynamics.dbl
                <Button variant="ghost" size="icon" className="w-5 h-5 ml-2"><X className="w-3 h-3"/></Button>
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <Button variant="ghost" size="icon">
          <Plus className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col flex-1 p-0">
          <Textarea
            defaultValue={kslExample}
            className="h-full text-sm bg-transparent border-0 rounded-none resize-none font-code focus-visible:ring-0"
          />
      </CardContent>
    </Card>
  );
}
