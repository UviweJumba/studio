import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileCode, Plus } from "lucide-react";
import { Button } from "../ui/button";

const kslExample = `
(kinematic_model
  (rigid_body
    (name "base")
    (mass 1.0)
    (inertia (1.0 1.0 1.0))
  )
  (rigid_body
    (name "link1")
    (mass 0.5)
    (inertia (0.5 0.5 0.5))
  )
  (joint
    (name "joint1")
    (type "revolute")
    (parent "base")
    (child "link1")
    (axis (0 0 1))
    (limit (lower -1.57) (upper 1.57))
  )
)
`;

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
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <FileCode className="w-5 h-5" />
          <CardTitle className="text-lg">Editor</CardTitle>
        </div>
        <Button variant="ghost" size="icon">
          <Plus className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col flex-1 p-0">
        <Tabs defaultValue="ksl" className="flex flex-col flex-1">
          <TabsList className="mx-6 bg-transparent border-b rounded-none p-0">
            <TabsTrigger value="ksl" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">structure.ksl</TabsTrigger>
            <TabsTrigger value="dbl" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">dynamics.dbl</TabsTrigger>
          </TabsList>
          <div className="flex-1 p-2 pt-0 h-full">
            <TabsContent value="ksl" className="h-full m-0">
              <Textarea
                defaultValue={kslExample}
                className="h-full text-sm bg-transparent border-0 rounded-none resize-none font-code focus-visible:ring-0"
              />
            </TabsContent>
            <TabsContent value="dbl" className="h-full m-0">
              <Textarea
                defaultValue={dblExample}
                className="h-full text-sm bg-transparent border-0 rounded-none resize-none font-code focus-visible:ring-0"
              />
            </TabsContent>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  );
}
