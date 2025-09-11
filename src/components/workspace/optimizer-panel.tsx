"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BrainCircuit, Play } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

const fitnessData = [
  { generation: 1, fitness: 85.3 },
  { generation: 2, fitness: 88.1 },
  { generation: 3, fitness: 89.5 },
  { generation: 4, fitness: 92.0 },
  { generation: 5, fitness: 93.2 },
  { generation: 6, fitness: 94.8 },
  { generation: 7, fitness: 95.5 },
  { generation: 8, fitness: 96.1 },
  { generation: 9, fitness: 96.3 },
  { generation: 10, fitness: 96.4 },
];

export function OptimizerPanel() {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
            <BrainCircuit className="w-5 h-5" />
            <CardTitle className="text-lg">Optimizer</CardTitle>
        </div>
        <CardDescription>Configure and monitor optimizers</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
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
        <div className="h-[150px]">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={fitnessData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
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
                    <Line type="monotone" dataKey="fitness" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
        <Button className="w-full">
            <Play className="w-4 h-4 mr-2"/>
            Run Optimization
        </Button>
      </CardContent>
    </Card>
  );
}
