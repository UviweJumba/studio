'use client';
import { ChevronsLeft, ChevronsRight, ChevronsUpDown } from "lucide-react";

export function AppHeader({ panelCollapsed, setPanelCollapsed }) {
  return (
    <div className="flex items-center justify-between bg-[#2c1c44] px-4 py-2 border-b border-[#3e3e3e]">
        <div className="flex items-center space-x-6">
            <h1 className="text-lg font-semibold">Optimization + Simulation IDE</h1>
        </div>
        <div className="flex items-center space-x-4">
            <button className="hover:bg-[#3c3c3c] px-3 py-1 rounded text-sm">File</button>
            <button className="hover:bg-[#3c3c3c] px-3 py-1 rounded text-sm">Edit</button>
            <button className="hover:bg-[#3c3c3c] px-3 py-1 rounded text-sm">Simulation</button>
            <button className="hover:bg-[#3c3c3c] px-3 py-1 rounded text-sm">Optimization</button>
            <button className="hover:bg-[#3c3c3c] px-3 py-1 rounded text-sm">Window</button>
            <button className="hover:bg-[#3c3c3c] px-3 py-1 rounded text-sm">Help</button>
        </div>
        <div className="flex items-center space-x-2">
            <button
                onClick={() => setPanelCollapsed(prev => ({ ...prev, left: !prev.left }))}
                className={`hover:bg-[#3c3c3c] p-1 rounded ${panelCollapsed.left ? 'text-[#e45727]' : ''}`}
                title="Toggle Left Panel"
            >
                <ChevronsLeft className="w-5 h-5" />
            </button>
            <button
                onClick={() => setPanelCollapsed(prev => ({ ...prev, right: !prev.right }))}
                className={`hover:bg-[#3c3c3c] p-1 rounded ${panelCollapsed.right ? 'text-[#e45727]' : ''}`}
                title="Toggle Right Panel"
            >
                <ChevronsRight className="w-5 h-5" />
            </button>
            <button
                onClick={() => setPanelCollapsed(prev => ({ ...prev, bottom: !prev.bottom }))}
                className={`hover:bg-[#3c3c3c] p-1 rounded ${panelCollapsed.bottom ? 'text-[#e45727]' : ''}`}
                title="Toggle Bottom Panel"
            >
                <ChevronsUpDown className="w-5 h-5" />
            </button>
        </div>
    </div>
  );
}
