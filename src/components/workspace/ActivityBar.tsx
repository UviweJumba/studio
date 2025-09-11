'use client';
import { FileText, Search, Bot, BarChart3, Settings, User } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"


const activityBarItems = [
    { icon: FileText, label: 'Explorer' },
    { icon: Search, label: 'Search' },
    { icon: Bot, label: 'Simulation' },
    { icon: BarChart3, label: 'Optimization' },
];

const activityBarBottomItems = [
    { icon: User, label: 'Account' },
    { icon: Settings, label: 'Settings' },
]

export function ActivityBar() {
  return (
    <TooltipProvider>
      <div className="w-12 h-screen bg-[#333333] flex flex-col justify-between items-center py-2 border-r border-[#3e3e3e]">
        <div className="flex flex-col items-center space-y-2">
            {activityBarItems.map((item, index) => (
                <Tooltip key={index}>
                    <TooltipTrigger asChild>
                        <button className="p-2 rounded-md hover:bg-gray-700 text-gray-400 hover:text-white data-[active=true]:text-white data-[active=true]:bg-gray-700" data-active={index === 0}>
                            <item.icon className="w-6 h-6" />
                        </button>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                        <p>{item.label}</p>
                    </TooltipContent>
                </Tooltip>
            ))}
        </div>
        <div className="flex flex-col items-center space-y-2">
            {activityBarBottomItems.map((item, index) => (
                 <Tooltip key={index}>
                    <TooltipTrigger asChild>
                        <button className="p-2 rounded-md hover:bg-gray-700 text-gray-400 hover:text-white">
                            <item.icon className="w-6 h-6" />
                        </button>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                        <p>{item.label}</p>
                    </TooltipContent>
                </Tooltip>
            ))}
        </div>
      </div>
    </TooltipProvider>
  );
}
