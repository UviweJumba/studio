'use client';
import { Code, Bot, BarChart, Settings, Terminal, Cpu } from "lucide-react";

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
    <div className="h-full p-4 bg-[#1e1e1e] text-gray-300 space-y-4">
        <div className="bg-[#252526] p-4 rounded-lg">
            <h3 className="text-sm font-semibold mb-3">Configuration</h3>
            <div className="space-y-3">
                {["Population size", "Mutation rate", "Crossover probability"].map(label => (
                    <div key={label} className="flex items-center justify-between">
                        <label className="text-sm">{label}</label>
                        <input type="number" className="bg-[#3c3c3c] text-white px-2 py-1 rounded w-20 text-sm" defaultValue={label === 'Population size' ? 50 : label === 'Mutation rate' ? 0.1 : 0.8} />
                    </div>
                ))}
                <div className="flex space-x-2 pt-2">
                    <button className="bg-[#3c3c3c] hover:bg-[#4f4f4f] px-3 py-1 rounded text-sm">Start</button>
                    <button className="bg-[#3c3c3c] hover:bg-[#4f4f4f] px-3 py-1 rounded text-sm">Pause</button>
                    <button className="bg-[#3c3c3c] hover:bg-[#4f4f4f] px-3 py-1 rounded text-sm">Stop</button>
                </div>
            </div>
        </div>
        <div className="bg-[#252526] p-4 rounded-lg">
            <h3 className="text-sm font-semibold mb-2">Gallery View</h3>
            <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="bg-[#3c3c3c] h-16 rounded flex items-center justify-center text-xs">Design {i}</div>
                ))}
            </div>
        </div>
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
