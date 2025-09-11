'use client';
import React, { useState, useRef, useEffect, useCallback } from 'react';

const App = () => {
  const [activeTabs, setActiveTabs] = useState({
    left: [{ id: 1, type: 'text', title: 'KSL.ksl', content: 'struct Quadruped {\n  // Robot structure definition\n  base: Box(0.5, 0.3, 0.2);\n  leg1: Leg(base, 0.2, 0.1);\n  leg2: Leg(base, -0.2, 0.1);\n  // ... more components\n}\n\n// Kinematic constraints\nconstraint base_fixed {\n  fixed(base, 0, 0, 0);\n}' }],
    center: [{ id: 2, type: 'simulation', title: 'Simulation View', content: '3D Scene' }],
    right: [{ id: 3, type: 'optimizer', title: 'Optimizer: NES', content: 'NES Optimizer' }],
    bottom: [{ id: 4, type: 'console', title: 'Console: Logs', content: '> Simulation started...\n> Optimizer NES: Gen 42, best = 0.87\n> Warning: step size too small' }]
  });
  
  const [activePanelTab, setActivePanelTab] = useState({
    left: 0,
    center: 0,
    right: 0,
    bottom: 0
  });
  
  const [panelCollapsed, setPanelCollapsed] = useState({
    left: false,
    center: false,
    right: false,
    bottom: false
  });
  
  const [panelSizes, setPanelSizes] = useState({
    left: 300,
    center: 600,
    right: 300,
    bottom: 200
  });
  
  const [isDragging, setIsDragging] = useState(false);
  const [draggedTab, setDraggedTab] = useState(null);
  const [draggedFromPanel, setDraggedFromPanel] = useState(null);
  const [draggedTabIndex, setDraggedTabIndex] = useState(null);
  
  const leftResizerRef = useRef();
  const rightResizerRef = useRef();
  const bottomResizerRef = useRef();
  
  const tabTypes = [
    { id: 'text', name: 'Text Editor', icon: '📄' },
    { id: 'simulation', name: 'Simulation View', icon: '🎮' },
    { id: 'data', name: 'Data: Metrics', icon: '📊' },
    { id: 'optimizer', name: 'Optimizer', icon: '⚙️' },
    { id: 'console', name: 'Console', icon: '📟' },
    { id: 'resource', name: 'Resource Monitor', icon: '📈' }
  ];
  
  const addTab = (panel, type) => {
    const newTab = {
      id: Date.now(),
      type,
      title: `${type === 'text' ? 'New File' : type === 'simulation' ? 'Simulation View' : type === 'data' ? 'Data: Metrics' : type === 'optimizer' ? 'Optimizer: New' : type === 'console' ? 'Console: Logs' : 'Resource Monitor'}.${type === 'text' ? 'ksl' : ''}`,
      content: type === 'text' ? '// New file\n' : type === 'simulation' ? '3D Scene View' : type === 'data' ? 'Metrics Dashboard' : type === 'optimizer' ? 'Optimizer Configuration' : type === 'console' ? '> ' : 'CPU: 0% | Memory: 0MB'
    };
    
    setActiveTabs(prev => ({
      ...prev,
      [panel]: [...prev[panel], newTab]
    }));
    
    setActivePanelTab(prev => ({
      ...prev,
      [panel]: prev[panel].length
    }));
  };
  
  const closeTab = (panel, index, e) => {
    e.stopPropagation();
    if (activeTabs[panel].length <= 1) return;
    
    setActiveTabs(prev => ({
      ...prev,
      [panel]: prev[panel].filter((_, i) => i !== index)
    }));
    
    if (index === activePanelTab[panel]) {
      setActivePanelTab(prev => ({
        ...prev,
        [panel]: Math.max(0, prev[panel] - 1)
      }));
    } else if (index < activePanelTab[panel]) {
      setActivePanelTab(prev => ({
        ...prev,
        [panel]: prev[panel] - 1
      }));
    }
  };
  
  const startDrag = (panel, index, e) => {
    setDraggedTab(activeTabs[panel][index]);
    setDraggedFromPanel(panel);
    setDraggedTabIndex(index);
    setIsDragging(true);
  };
  
  const handleDrop = (targetPanel) => {
    if (!draggedTab || !draggedFromPanel || draggedFromPanel === targetPanel) {
        setIsDragging(false);
        setDraggedTab(null);
        setDraggedFromPanel(null);
        setDraggedTabIndex(null);
        return;
    };
    
    // Remove from source panel
    let newSourceTabs = activeTabs[draggedFromPanel].filter((_, i) => i !== draggedTabIndex);
    
    // Add to target panel
    let newTargetTabs = [...activeTabs[targetPanel], draggedTab];
    
    setActiveTabs(prev => ({
      ...prev,
      [draggedFromPanel]: newSourceTabs,
      [targetPanel]: newTargetTabs
    }));
    
    if (draggedTabIndex === activePanelTab[draggedFromPanel]) {
      setActivePanelTab(prev => ({
        ...prev,
        [draggedFromPanel]: Math.max(0, newSourceTabs.length - 1)
      }));
    } else if (draggedTabIndex < activePanelTab[draggedFromPanel]) {
        setActivePanelTab(prev => ({
            ...prev,
            [draggedFromPanel]: prev[draggedFromPanel] -1
        }))
    }
    
    setActivePanelTab(prev => ({
      ...prev,
      [targetPanel]: newTargetTabs.length - 1
    }));
    
    setDraggedTab(null);
    setDraggedFromPanel(null);
    setDraggedTabIndex(null);
    setIsDragging(false);
  };
  
  const renderTabContent = (tab) => {
    switch (tab.type) {
      case 'text':
        return (
          <div className="h-full bg-gray-900 p-4 font-mono text-sm overflow-auto">
            {tab.content.split('\n').map((line, i) => (
              <div key={i} className="flex">
                <span className="text-gray-500 w-8 text-right mr-4">{i + 1}</span>
                <span className={line.includes('//') ? 'text-green-400' : line.includes('struct') || line.includes('constraint') ? 'text-blue-400' : ''}>
                  {line}
                </span>
              </div>
            ))}
          </div>
        );
      case 'simulation':
        return (
          <div className="h-full bg-gray-800 p-4">
            <div className="w-full h-4/5 bg-gray-900 rounded-lg flex items-center justify-center mb-4">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">3D</span>
                </div>
                <p className="text-gray-300">Robot/structure displayed in 3D space</p>
                <p className="text-gray-400 text-sm">Overlays: velocity vectors, forces, metrics</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                <button className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded text-sm">Play</button>
                <button className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded text-sm">Pause</button>
                <button className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded text-sm">Step</button>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-300">Time: 00:14</span>
                <div className="w-32 bg-gray-700 rounded h-2">
                  <div className="bg-orange-500 h-2 rounded" style={{width: '45%'}}></div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'data':
        return (
          <div className="h-full p-4">
            <div className="grid grid-cols-2 gap-4 h-full">
              <div className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-sm font-semibold mb-2 text-gray-300">Energy Usage vs Time</h3>
                <div className="w-full h-32 bg-gray-900 rounded relative">
                  <svg className="w-full h-full" viewBox="0 0 100 50">
                    <path d="M 0 40 L 20 35 L 40 30 L 60 25 L 80 20 L 100 15" stroke="#e45727" strokeWidth="2" fill="none" />
                  </svg>
                </div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-sm font-semibold mb-2 text-gray-300">Fitness Progression</h3>
                <div className="w-full h-32 bg-gray-900 rounded relative">
                  <svg className="w-full h-full" viewBox="0 0 100 50">
                    <path d="M 0 45 L 20 40 L 40 30 L 60 25 L 80 15 L 100 10" stroke="#e45727" strokeWidth="2" fill="none" />
                  </svg>
                </div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-sm font-semibold mb-2 text-gray-300">Constraint Violations</h3>
                <div className="w-full h-32 bg-gray-900 rounded relative">
                  <svg className="w-full h-full" viewBox="0 0 100 50">
                    <path d="M 0 10 L 20 15 L 40 20 L 60 25 L 80 30 L 100 35" stroke="#e45727" strokeWidth="2" fill="none" />
                  </svg>
                </div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-sm font-semibold mb-2 text-gray-300">Center of Mass</h3>
                <div className="w-full h-32 bg-gray-900 rounded relative">
                  <svg className="w-full h-full" viewBox="0 0 100 50">
                    <path d="M 0 30 L 20 28 L 40 25 L 60 27 L 80 23 L 100 25" stroke="#e45727" strokeWidth="2" fill="none" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        );
      case 'optimizer':
        return (
          <div className="h-full p-4">
            <div className="space-y-4">
              <div className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-sm font-semibold mb-3 text-gray-300">Configuration</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-gray-300">Population size</label>
                    <input type="number" className="bg-gray-700 text-white px-2 py-1 rounded w-20 text-sm" defaultValue="50" />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-gray-300">Mutation rate</label>
                    <input type="number" className="bg-gray-700 text-white px-2 py-1 rounded w-20 text-sm" defaultValue="0.1" />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-gray-300">Crossover probability</label>
                    <input type="number" className="bg-gray-700 text-white px-2 py-1 rounded w-20 text-sm" defaultValue="0.8" />
                  </div>
                  <div className="flex space-x-2 pt-2">
                    <button className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded text-sm">Start</button>
                    <button className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded text-sm">Pause</button>
                    <button className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded text-sm">Stop</button>
                  </div>
                </div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-sm font-semibold mb-2 text-gray-300">Fitness vs Generation</h3>
                <div className="w-full h-32 bg-gray-900 rounded relative">
                  <svg className="w-full h-full" viewBox="0 0 100 50">
                    <path d="M 0 45 L 10 40 L 20 38 L 30 35 L 40 30 L 50 28 L 60 25 L 70 20 L 80 18 L 90 15 L 100 12" stroke="#e45727" strokeWidth="2" fill="none" />
                    <path d="M 0 40 L 10 38 L 20 36 L 30 33 L 40 31 L 50 29 L 60 26 L 70 23 L 80 21 L 90 18 L 100 15" stroke="#4ade80" strokeWidth="1" fill="none" strokeDasharray="3,3" />
                  </svg>
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Best-so-far</span>
                  <span>Average</span>
                </div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-sm font-semibold mb-2 text-gray-300">Gallery View</h3>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="bg-gray-700 h-16 rounded flex items-center justify-center text-xs">
                      Design {i}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 'console':
        return (
          <div className="h-full bg-black p-4 font-mono text-sm overflow-auto">
            {tab.content.split('\n').map((line, i) => (
              <div key={i} className={line.includes('Warning') ? 'text-orange-400' : line.includes('Error') ? 'text-red-400' : 'text-gray-300'}>
                {line}
              </div>
            ))}
          </div>
        );
      case 'resource':
        return (
          <div className="h-full p-4">
            <div className="space-y-4">
              <div className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-sm font-semibold mb-3 text-gray-300">System Resources</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>CPU Usage</span>
                      <span>23%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded h-2">
                      <div className="bg-orange-500 h-2 rounded" style={{width: '23%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Memory Usage</span>
                      <span>1.2 GB / 8 GB</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded h-2">
                      <div className="bg-blue-500 h-2 rounded" style={{width: '15%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>GPU Usage</span>
                      <span>8%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded h-2">
                      <div className="bg-purple-500 h-2 rounded" style={{width: '8%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-sm font-semibold mb-2 text-gray-300">Performance Metrics</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-400">Simulation FPS</div>
                    <div className="text-white">60</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Optimization Step/s</div>
                    <div className="text-white">12</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Memory Allocated</div>
                    <div className="text-white">892 MB</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Threads</div>
                    <div className="text-white">8</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <div className="p-4">Content for {tab.type}</div>;
    }
  };
  
  const Panel = ({ position, children, isCollapsed, onToggleCollapse, size }) => {
    
    const handleMouseDown = useCallback((e) => {
        e.preventDefault();
        
        const startX = e.clientX;
        const startY = e.clientY;
        const startWidth = panelSizes[position];
        const startHeight = panelSizes.bottom;

        const handleMouseMove = (moveEvent) => {
            if (position === 'left') {
                const newWidth = Math.max(200, Math.min(800, startWidth + moveEvent.clientX - startX));
                setPanelSizes(prev => ({ ...prev, left: newWidth }));
            } else if (position === 'right') {
                const newWidth = Math.max(200, Math.min(800, startWidth - (moveEvent.clientX - startX)));
                setPanelSizes(prev => ({ ...prev, right: newWidth }));
            } else if (position === 'bottom') {
                const newHeight = Math.max(100, Math.min(400, startHeight - (moveEvent.clientY - startY)));
                setPanelSizes(prev => ({ ...prev, bottom: newHeight }));
            }
        };

        const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    }, [position, panelSizes]);


    const isHorizontal = position === 'bottom';
    const style = {
      [isHorizontal ? 'height' : 'width']: isCollapsed ? 0 : size,
      [isHorizontal ? 'minHeight' : 'minWidth']: isCollapsed ? 0 : 'auto',
      [isHorizontal ? 'overflowY' : 'overflowX']: 'hidden'
    };

    return (
        <div className="relative flex-shrink-0" style={style}>
            {!isCollapsed && (
                <div className="h-full w-full">
                    {children}
                    {position !== 'center' && (
                        <div
                            onMouseDown={handleMouseDown}
                            className={`absolute bg-gray-700 hover:bg-gray-600 z-10 
                                ${isHorizontal 
                                    ? 'cursor-row-resize h-1 left-0 right-0 -top-0.5' 
                                    : 'cursor-col-resize w-1 top-0 bottom-0 -right-0.5'
                                }
                                ${position === 'left' ? '-right-0.5' : ''}
                            `}
                        />
                    )}
                </div>
            )}
        </div>
    );
};
  
  const TabPanel = ({ panelKey, tabs, activeIndex, onTabChange, onAddTab, onCloseTab, onDragStart, onDrop }) => {
    return (
      <div className="flex flex-col h-full bg-gray-800 border border-gray-700 overflow-hidden">
        <div className="flex items-center bg-gray-900 border-b border-gray-700 px-2 py-1 flex-shrink-0">
          {tabs.map((tab, index) => (
            <div
              key={tab.id}
              className={`flex items-center px-3 py-1 text-sm cursor-pointer border-r border-gray-700 ${
                activeIndex === index ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
              onClick={() => onTabChange(index)}
              draggable
              onDragStart={(e) => onDragStart(panelKey, index, e)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDrop(panelKey)}
            >
              <span className="mr-2">{tabTypes.find(t => t.id === tab.type)?.icon || '📄'}</span>
              <span>{tab.title}</span>
              {tabs.length > 1 && (
                <button 
                  onClick={(e) => onCloseTab(panelKey, index, e)}
                  className="ml-2 hover:bg-gray-600 rounded p-0.5"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          ))}
          <div className="relative">
            <button 
              className="add-tab-button flex items-center px-3 py-1 text-sm text-gray-400 hover:text-white hover:bg-gray-700"
              onClick={(e) => {
                e.stopPropagation();
                const menu = document.getElementById(`add-tab-menu-${panelKey}`);
                menu.classList.toggle('hidden');
              }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>
            <div 
              id={`add-tab-menu-${panelKey}`}
              className="absolute top-full right-0 mt-1 bg-gray-800 border border-gray-700 rounded shadow-lg z-10 hidden"
            >
              {tabTypes.map(type => (
                <button
                  key={type.id}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={() => {
                    addTab(panelKey, type.id);
                    document.getElementById(`add-tab-menu-${panelKey}`).classList.add('hidden');
                  }}
                >
                  {type.icon} {type.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-auto">
          {tabs.length > 0 && renderTabContent(tabs[activeIndex])}
        </div>
      </div>
    );
  };
  
  useEffect(() => {
    const handleClickOutside = (e) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.add-tab-button')) {
        document.querySelectorAll('[id^="add-tab-menu-"]').forEach(menu => {
          menu.classList.add('hidden');
        });
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);
  
  return (
    <div className="h-screen flex flex-col bg-[#1f1f1f] text-[#ede9e6] font-sans">
      {/* Top Menu Bar */}
      <div className="flex items-center justify-between bg-[#2c1c44] px-4 py-2 border-b border-[#2c1c44]">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <h1 className="text-lg font-semibold">Optimization + Simulation IDE</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button className="hover:bg-[#2c1c44]/50 px-3 py-1 rounded text-sm">File</button>
          <button className="hover:bg-[#2c1c44]/50 px-3 py-1 rounded text-sm">Edit</button>
          <button className="hover:bg-[#2c1c44]/50 px-3 py-1 rounded text-sm">Simulation</button>
          <button className="hover:bg-[#2c1c44]/50 px-3 py-1 rounded text-sm">Optimization</button>
          <button className="hover:bg-[#2c1c44]/50 px-3 py-1 rounded text-sm">Window</button>
          <button className="hover:bg-[#2c1c44]/50 px-3 py-1 rounded text-sm">Help</button>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => setPanelCollapsed(prev => ({ ...prev, left: !prev.left }))}
            className={`hover:bg-[#2c1c44]/50 p-1 rounded ${panelCollapsed.left ? 'text-[#e45727]' : ''}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={() => setPanelCollapsed(prev => ({ ...prev, right: !prev.right }))}
            className={`hover:bg-[#2c1c44]/50 p-1 rounded ${panelCollapsed.right ? 'text-[#e45727]' : ''}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button 
            onClick={() => setPanelCollapsed(prev => ({ ...prev, bottom: !prev.bottom }))}
            className={`hover:bg-[#2c1c44]/50 p-1 rounded ${panelCollapsed.bottom ? 'text-[#e45727]' : ''}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel */}
        <Panel 
          position="left" 
          isCollapsed={panelCollapsed.left}
          onToggleCollapse={() => setPanelCollapsed(prev => ({ ...prev, left: !prev.left }))}
          size={panelSizes.left}
        >
          {activeTabs.left.length > 0 && (
            <TabPanel
              panelKey="left"
              tabs={activeTabs.left}
              activeIndex={activePanelTab.left}
              onTabChange={(index) => setActivePanelTab(prev => ({ ...prev, left: index }))}
              onAddTab={() => addTab('left', 'text')}
              onCloseTab={closeTab}
              onDragStart={startDrag}
              onDrop={handleDrop}
            />
          )}
        </Panel>

        {/* Center & Bottom Panels */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Center Panel Content */}
            <div className='flex-1 min-h-0' onDragOver={(e) => e.preventDefault()} onDrop={() => handleDrop('center')}>
              {activeTabs.center.length > 0 && (
                <TabPanel
                  panelKey="center"
                  tabs={activeTabs.center}
                  activeIndex={activePanelTab.center}
                  onTabChange={(index) => setActivePanelTab(prev => ({ ...prev, center: index }))}
                  onAddTab={() => addTab('center', 'simulation')}
                  onCloseTab={closeTab}
                  onDragStart={startDrag}
                  onDrop={handleDrop}
                />
              )}
          </div>
          {/* Bottom Panel */}
            <Panel 
              position="bottom" 
              isCollapsed={panelCollapsed.bottom}
              onToggleCollapse={() => setPanelCollapsed(prev => ({ ...prev, bottom: !prev.bottom }))}
              size={panelSizes.bottom}
            >
              {activeTabs.bottom.length > 0 && (
                <TabPanel
                  panelKey="bottom"
                  tabs={activeTabs.bottom}
                  activeIndex={activePanelTab.bottom}
                  onTabChange={(index) => setActivePanelTab(prev => ({ ...prev, bottom: index }))}
                  onAddTab={() => addTab('bottom', 'console')}
                  onCloseTab={closeTab}
                  onDragStart={startDrag}
                  onDrop={handleDrop}
                />
              )}
            </Panel>
        </div>

        {/* Right Panel */}
        <Panel 
          position="right" 
          isCollapsed={panelCollapsed.right}
          onToggleCollapse={() => setPanelCollapsed(prev => ({ ...prev, right: !prev.right }))}
          size={panelSizes.right}
        >
          {activeTabs.right.length > 0 && (
            <TabPanel
              panelKey="right"
              tabs={activeTabs.right}
              activeIndex={activePanelTab.right}
              onTabChange={(index) => setActivePanelTab(prev => ({ ...prev, right: index }))}
              onAddTab={() => addTab('right', 'optimizer')}
              onCloseTab={closeTab}
              onDragStart={startDrag}
              onDrop={handleDrop}
            />
          )}
        </Panel>
      </div>

      {/* Drag Overlay */}
      {isDragging && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center pointer-events-none">
          <div className="bg-gray-800 border border-gray-600 rounded-lg p-4 shadow-2xl">
            <div className="flex items-center">
              <span className="mr-2">{tabTypes.find(t => t.id === draggedTab?.type)?.icon || '📄'}</span>
              <span>{draggedTab?.title}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

    