"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, LayoutGrid } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend } from "recharts";

const performanceData = [
    { time: 0, torque: 10, velocity: 0 },
    { time: 1, torque: 15, velocity: 5 },
    { time: 2, torque: 25, velocity: 12 },
    { time: 3, torque: 20, velocity: 18 },
    { time: 4, torque: 30, velocity: 22 },
    { time: 5, torque: 28, velocity: 25 },
    { time: 6, torque: 45, velocity: 26 },
];

export function DashboardPanel() {
  return (
    <Card className="flex flex-col h-full bg-card/80">
      <CardHeader className="flex-row items-center justify-between">
        <div className="flex items-center gap-2">
            <LayoutGrid className="w-5 h-5" />
            <CardTitle className="text-lg">Dashboard</CardTitle>
        </div>
        <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
        </Button>
      </CardHeader>
      <CardContent className="flex-1 -ml-4">
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                <XAxis dataKey="time" name="Time" unit="s" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                    contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        borderColor: "hsl(var(--border))",
                        color: "hsl(var(--card-foreground))",
                    }}
                />
                <Legend wrapperStyle={{fontSize: "12px"}} />
                <Line type="monotone" dataKey="torque" name="Torque (Nm)" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="velocity" name="Velocity (rad/s)" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
