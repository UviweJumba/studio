'use client';
import { Code, Bot, BarChart, Settings, Terminal, Cpu, Play, Pause, StepForward, RotateCcw, StopCircle, Upload, TestTube2, ChevronsUpDown, PlusCircle, Trash2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Bar, BarChart as RechartsBarChart, CartesianGrid, XAxis } from "recharts"

const chartData = [
  { generation: "1", fitness: 186 },
  { generation: "2", fitness: 305 },
  { generation: "3", fitness: 237 },
  { generation: "4", fitness: 273 },
  { generation: "5", fitness: 209 },
  { generation: "6", fitness: 214 },
]

const chartConfig = {
  fitness: {
    label: "Fitness",
    color: "hsl(var(--chart-1))",
  },
}


const TextEditorContent = ({ tab }) => (
  <div className="h-full bg-[#1e1e1e] p-4 font-mono text-sm overflow-auto text-[#d4d4d4]">
    {tab.content.split('\\n').map((line, i) => (
      <div key={i} className="flex">
        <span className="text-gray-500 w-8 text-right mr-4 select-none">{i + 1}</span>
        <span className={line.includes('//') ? 'text-[#6a9955]' : line.match(/struct|constraint/) ? 'text-[#569cd6]' : line.match(/Box|Leg|fixed/) ? 'text-[#4ec9b0]' : ''}>
          {line}
        </span>
      </div>
    ))}
  </div>
);

const SimulationContent = ({ tab }) => (
  <div className="h-full bg-[#1e1e1e] p-4 flex flex-col items-center justify-center">
    <div className="text-center">
      <Bot size={64} className="mx-auto text-gray-500 mb-4" />
      <p className="text-gray-400">3D Simulation View</p>
      <p className="text-gray-500 text-sm">{tab.content}</p>
    </div>
    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
      <div className="flex space-x-2">
        <button className="bg-[#3c3c3c] hover:bg-[#4f4f4f] px-3 py-1 rounded text-sm">Play</button>
        <button className="bg-[#3c3c3c] hover:bg-[#4f4f4f] px-3 py-1 rounded text-sm">Pause</button>
        <button className="bg-[#3c3c3c] hover:bg-[#4f4f4f] px-3 py-1 rounded text-sm">Step</button>
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-400">Time: 00:14</span>
        <div className="w-32 bg-[#3c3c3c] rounded h-2">
          <div className="bg-[#007acc] h-2 rounded" style={{width: '45%'}}></div>
        </div>
      </div>
    </div>
  </div>
);

const DataContent = () => (
    <div className="h-full p-4 bg-[#1e1e1e] text-gray-300">
        <div className="grid grid-cols-2 gap-4 h-full">
            {[ "Energy Usage", "Fitness Progression", "Constraint Violations", "Center of Mass"].map(title => (
                <div key={title} className="bg-[#252526] p-4 rounded-lg">
                    <h3 className="text-sm font-semibold mb-2">{title}</h3>
                    <div className="w-full h-32 bg-[#1e1e1e] rounded flex items-center justify-center">
                       <BarChart className="w-16 h-16 text-gray-600"/>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const OptimizerContent = () => (
    <div className="h-full p-4 bg-[#1e1e1e] text-gray-300 space-y-4 overflow-auto">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Optimizer: NES</h2>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm"><Play className="mr-2" /> Start</Button>
                <Button variant="ghost" size="sm"><Pause className="mr-2" /> Pause</Button>
                <Button variant="ghost" size="sm"><StopCircle className="mr-2" /> Stop</Button>
                <Button variant="ghost" size="sm"><StepForward className="mr-2" /> Step</Button>
                <Button variant="ghost" size="sm"><RotateCcw className="mr-2" /> Reset</Button>
            </div>
        </div>

        <Accordion type="multiple" defaultValue={['config', 'parameters', 'metrics']} className="w-full">
            <AccordionItem value="config">
                <AccordionTrigger className="text-base">Basic Configuration</AccordionTrigger>
                <AccordionContent>
                    <div className="grid grid-cols-2 gap-4 p-4 bg-[#252526] rounded-lg">
                        <div className="space-y-2">
                            <Label htmlFor="algorithm">Algorithm</Label>
                            <Select defaultValue="cma-es">
                                <SelectTrigger id="algorithm">
                                    <SelectValue placeholder="Select algorithm" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ga">Genetic Algorithm</SelectItem>
                                    <SelectItem value="cma-es">CMA-ES</SelectItem>
                                    <SelectItem value="policy-gradient">Policy Gradient</SelectItem>
                                    <SelectItem value="nes">Natural Evolution Strategies</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="population-size">Population Size</Label>
                            <Input id="population-size" type="number" defaultValue="128" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="iterations">Iterations</Label>
                            <Input id="iterations" type="number" defaultValue="1000" />
                        </div>
                        <div className="flex items-center space-x-2 pt-6">
                            <Switch id="reproducibility" />
                            <Label htmlFor="reproducibility">Reproducibility (fixed seed)</Label>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="parameters">
                <AccordionTrigger className="text-base">Parameter Assembly</AccordionTrigger>
                <AccordionContent>
                    <div className="p-4 bg-[#252526] rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-semibold">Parameters to Optimize</h3>
                            <Button variant="ghost" size="sm"><PlusCircle className="mr-2" /> Add Parameter</Button>
                        </div>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Parameter</TableHead>
                                    <TableHead>Min</TableHead>
                                    <TableHead>Max</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>leg1.joint_stiffness</TableCell>
                                    <TableCell><Input type="number" defaultValue="0.1" className="h-8" /></TableCell>
                                    <TableCell><Input type="number" defaultValue="10.0" className="h-8" /></TableCell>
                                    <TableCell>
                                        <Select defaultValue="continuous">
                                            <SelectTrigger className="h-8">
                                                <SelectValue/>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="continuous">Continuous</SelectItem>
                                                <SelectItem value="discrete">Discrete</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                    <TableCell><Button variant="ghost" size="icon" className="h-8 w-8"><Trash2 className="h-4 w-4 text-destructive"/></Button></TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>leg2.joint_stiffness</TableCell>
                                    <TableCell><Input type="number" defaultValue="0.1" className="h-8" /></TableCell>
                                    <TableCell><Input type="number" defaultValue="10.0" className="h-8" /></TableCell>
                                    <TableCell>
                                        <Select defaultValue="continuous">
                                            <SelectTrigger className="h-8">
                                                <SelectValue/>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="continuous">Continuous</SelectItem>
                                                <SelectItem value="discrete">Discrete</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                    <TableCell><Button variant="ghost" size="icon" className="h-8 w-8"><Trash2 className="h-4 w-4 text-destructive"/></Button></TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="fitness">
                <AccordionTrigger className="text-base">Fitness Function</AccordionTrigger>
                <AccordionContent>
                     <div className="p-4 bg-[#252526] rounded-lg flex items-center gap-4">
                        <Select defaultValue="reward.py">
                            <SelectTrigger className="w-[250px]">
                                <SelectValue placeholder="Select function" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="reward.py">max_velocity.py</SelectItem>
                                <SelectItem value="min_energy.py">min_energy.py</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button variant="outline" size="sm"><Upload className="mr-2 h-4 w-4" /> Upload Snippet</Button>
                        <Button variant="outline" size="sm"><TestTube2 className="mr-2 h-4 w-4" /> Test Function</Button>
                    </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="metrics">
                <AccordionTrigger className="text-base">Live Metrics</AccordionTrigger>
                <AccordionContent>
                    <div className="grid grid-cols-2 gap-4 p-4 bg-[#252526] rounded-lg">
                        <Card>
                            <CardHeader>
                                <CardTitle>Best Fitness vs. Generation</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ChartContainer config={chartConfig} className="h-[200px] w-full">
                                    <RechartsBarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                    <CartesianGrid vertical={false} />
                                    <XAxis dataKey="generation" tickLine={false} tickMargin={10} axisLine={false} />
                                    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                                    <Bar dataKey="fitness" fill="var(--color-fitness)" radius={4} />
                                    </RechartsBarChart>
                                </ChartContainer>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Population Diversity</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[200px] w-full flex items-center justify-center text-muted-foreground">
                                    <p>Diversity plot placeholder</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    </div>
);


const ConsoleContent = ({ tab }) => (
    <div className="h-full bg-black p-4 font-mono text-sm overflow-auto">
        {tab.content.split('\\n').map((line, i) => (
            <div key={i} className={line.includes('Warning') ? 'text-yellow-400' : line.includes('Error') ? 'text-red-500' : 'text-gray-300'}>
                {line}
            </div>
        ))}
    </div>
);

const ResourceContent = () => (
    <div className="h-full p-4 bg-[#1e1e1e] text-gray-300 space-y-4">
        <div className="bg-[#252526] p-4 rounded-lg">
            <h3 className="text-sm font-semibold mb-3">System Resources</h3>
            <div className="space-y-3">
                <div>
                    <div className="flex justify-between text-sm mb-1"><span>CPU Usage</span><span>23%</span></div>
                    <div className="w-full bg-[#3c3c3c] rounded h-2"><div className="bg-[#007acc] h-2 rounded" style={{width: '23%'}}></div></div>
                </div>
                <div>
                    <div className="flex justify-between text-sm mb-1"><span>Memory Usage</span><span>1.2 GB / 8 GB</span></div>
                    <div className="w-full bg-[#3c3c3c] rounded h-2"><div className="bg-green-500 h-2 rounded" style={{width: '15%'}}></div></div>
                </div>
            </div>
        </div>
    </div>
);


export const renderTabContent = (tab) => {
    if (!tab) return <div className="h-full bg-[#1e1e1e]" />;
    
    switch (tab.type) {
        case 'text': return <TextEditorContent tab={tab} />;
        case 'simulation': return <SimulationContent tab={tab} />;
        case 'data': return <DataContent />;
        case 'optimizer': return <OptimizerContent />;
        case 'console': return <ConsoleContent tab={tab} />;
        case 'resource': return <ResourceContent />;
        default: return <div className="p-4 bg-[#1e1e1e]">Content for {tab.type}</div>;
    }
};
