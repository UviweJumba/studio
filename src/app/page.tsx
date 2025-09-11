'use client';
import React, { useState, useCallback } from 'react';
import { Panel } from '@/components/workspace/Panel';
import { TabPanel } from '@/components/workspace/TabPanel';
import { DragOverlay } from '@/components/workspace/DragOverlay';
import { AppHeader } from '@/components/workspace/AppHeader';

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
    right: false,
    bottom: false
  });
  
  const [panelSizes, setPanelSizes] = useState({
    left: 300,
    right: 300,
    bottom: 200
  });
  
  const [draggedTab, setDraggedTab] = useState(null);

  const addTab = useCallback((panel, type) => {
    const newTab = {
      id: Date.now(),
      type,
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} View`,
      content: `${type.charAt(0).toUpperCase() + type.slice(1)} Content`,
    };
    
    setActiveTabs(prev => ({
      ...prev,
      [panel]: [...prev[panel], newTab]
    }));
    
    setActivePanelTab(prev => ({
      ...prev,
      [panel]: prev[panel].length
    }));
  }, []);
  
  const closeTab = useCallback((panel, index) => {
    if (activeTabs[panel].length <= 1) return;
    
    setActiveTabs(prev => {
        const newTabs = prev[panel].filter((_, i) => i !== index);
        return {...prev, [panel]: newTabs};
    });
    
    setActivePanelTab(prev => {
        if (index === prev[panel]) {
            return { ...prev, [panel]: Math.max(0, prev[panel] - 1) };
        }
        if (index < prev[panel]) {
            return { ...prev, [panel]: prev[panel] - 1 };
        }
        return prev;
    });
  }, [activeTabs]);
  
  const startDrag = useCallback((panel, index) => {
    const tab = activeTabs[panel][index];
    setDraggedTab({ ...tab, fromPanel: panel, fromIndex: index });
  }, [activeTabs]);
  
  const handleDrop = useCallback((targetPanel) => {
    if (!draggedTab || draggedTab.fromPanel === targetPanel) {
        setDraggedTab(null);
        return;
    };
    
    const { fromPanel, fromIndex, ...tabToMove } = draggedTab;

    setActiveTabs(prev => {
        const sourceTabs = prev[fromPanel].filter((_, i) => i !== fromIndex);
        const targetTabs = [...prev[targetPanel], tabToMove];
        return {
            ...prev,
            [fromPanel]: sourceTabs,
            [targetPanel]: targetTabs
        };
    });
    
    setActivePanelTab(prev => {
        const newActive = {...prev};
        if (fromIndex === prev[fromPanel] || fromIndex < prev[fromPanel]) {
            newActive[fromPanel] = Math.max(0, prev[fromPanel] - (fromIndex <= prev[fromPanel] ? 1 : 0));
        }
        newActive[targetPanel] = activeTabs[targetPanel].length;
        return newActive;
    });

    setDraggedTab(null);
  }, [draggedTab, activeTabs]);

  const stopDrag = useCallback(() => {
    setDraggedTab(null);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-[#1f1f1f] text-[#ede9e6] font-sans overflow-hidden">
      <AppHeader panelCollapsed={panelCollapsed} setPanelCollapsed={setPanelCollapsed} />
      
      <div className="flex-1 flex overflow-hidden">
        <Panel 
          position="left" 
          isCollapsed={panelCollapsed.left}
          size={panelSizes.left}
          setPanelSizes={setPanelSizes}
          onDrop={() => handleDrop('left')}
        >
          {activeTabs.left.length > 0 && (
            <TabPanel
              panelKey="left"
              tabs={activeTabs.left}
              activeIndex={activePanelTab.left}
              onTabChange={(index) => setActivePanelTab(prev => ({ ...prev, left: index }))}
              onAddTab={addTab}
              onCloseTab={closeTab}
              onDragStart={startDrag}
              onDragEnd={stopDrag}
            />
          )}
        </Panel>

        <div className="flex-1 flex flex-col min-w-0" onDragOver={(e) => e.preventDefault()} onDrop={() => handleDrop('center')}>
            <div className='flex-1 min-h-0'>
              {activeTabs.center.length > 0 && (
                <TabPanel
                  panelKey="center"
                  tabs={activeTabs.center}
                  activeIndex={activePanelTab.center}
                  onTabChange={(index) => setActivePanelTab(prev => ({ ...prev, center: index }))}
                  onAddTab={addTab}
                  onCloseTab={closeTab}
                  onDragStart={startDrag}
                  onDragEnd={stopDrag}
                />
              )}
            </div>
            <Panel 
              position="bottom" 
              isCollapsed={panelCollapsed.bottom}
              size={panelSizes.bottom}
              setPanelSizes={setPanelSizes}
              onDrop={() => handleDrop('bottom')}
            >
              {activeTabs.bottom.length > 0 && (
                <TabPanel
                  panelKey="bottom"
                  tabs={activeTabs.bottom}
                  activeIndex={activePanelTab.bottom}
                  onTabChange={(index) => setActivePanelTab(prev => ({ ...prev, bottom: index }))}
                  onAddTab={addTab}
                  onCloseTab={closeTab}
                  onDragStart={startDrag}
                  onDragEnd={stopDrag}
                />
              )}
            </Panel>
        </div>

        <Panel 
          position="right" 
          isCollapsed={panelCollapsed.right}
          size={panelSizes.right}
          setPanelSizes={setPanelSizes}
          onDrop={() => handleDrop('right')}
        >
          {activeTabs.right.length > 0 && (
            <TabPanel
              panelKey="right"
              tabs={activeTabs.right}
              activeIndex={activePanelTab.right}
              onTabChange={(index) => setActivePanelTab(prev => ({ ...prev, right: index }))}
              onAddTab={addTab}
              onCloseTab={closeTab}
              onDragStart={startDrag}
              onDragEnd={stopDrag}
            />
          )}
        </Panel>
      </div>

      <DragOverlay draggedTab={draggedTab} />
    </div>
  );
};

export default App;
