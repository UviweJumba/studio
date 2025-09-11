"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BrainCircuit, Play } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend } from "recharts";

const fitnessData = [
  { generation: 1, fitness: 85.3, avg: 80.1 },
  { generation: 2, fitness: 88.1, avg: 82.3 },
  { generation: 3, fitness: 89.5, avg: 85.0 },
  { generation: 4, fitness: 92.0, avg: 88.2 },
  { generation: 5, fitness: 93.2, avg: 90.1 },
  { generation: 6, fitness: 94.8, avg: 91.5 },
  { generation: 7, fitness: 95.5, avg: 92.3 },
  { generation: 8, fitness: 96.1, avg: 93.1 },
  { generation: 9, fitness: 96.3, avg: 93.8 },
  { generation: 10, fitness: 96.4, avg: 94.2 },
];

export function OptimizerPanel() {
  return (
    <Card className="flex flex-col h-full bg-card/80">
      <CardHeader>
        <div className="flex items-center gap-2">
            <BrainCircuit className="w-5 h-5" />
            <CardTitle className="text-lg">Optimizer</CardTitle>
        </div>
        <CardDescription>Configure and monitor optimizers</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="optimizer">Optimizer</Label>
            <Select defaultValue="nes">
              <SelectTrigger id="optimizer">
                <SelectValue placeholder="Select optimizer" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nes">NES</SelectItem>
                <SelectItem value="cma-es">CMA-ES</SelectItem>
                <SelectItem value="co-opt">Co-Opt</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="generations">Generations</Label>
            <Input id="generations" type="number" defaultValue="100" />
          </div>
        </div>
        <div className="h-[150px] -ml-4">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={fitnessData} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                    <XAxis dataKey="generation" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            borderColor: "hsl(var(--border))",
                            color: "hsl(var(--card-foreground))",
                        }}
                    />
                    <Legend wrapperStyle={{fontSize: "12px"}}/>
                    <Line type="monotone" dataKey="fitness" name="Best-so-far" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="avg" name="Average" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} strokeDasharray="3 3" />
                </LineChart>
            </ResponsiveContainer>
        </div>
        <div className="grid gap-2">
            <h3 className="text-sm font-semibold text-muted-foreground">Gallery View</h3>
            <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="bg-accent h-16 rounded flex items-center justify-center text-xs">
                    Design {i}
                    </div>
                ))}
            </div>
        </div>
        <Button className="w-full">
            <Play className="w-4 h-4 mr-2"/>
            Run Optimization
        </Button>
      </CardContent>
    </Card>
  );
}
