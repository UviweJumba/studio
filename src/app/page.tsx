'use client';
import React, { useState, useCallback, useEffect } from 'react';
import { Panel } from '@/components/workspace/Panel';
import { TabPanel } from '@/components/workspace/TabPanel';
import { DragOverlay } from '@/components/workspace/DragOverlay';
import { ActivityBar } from '@/components/workspace/ActivityBar';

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
    
    setActiveTabs(prev => {
      const newPanelTabs = prev[panel] ? [...prev[panel], newTab] : [newTab];
      return { ...prev, [panel]: newPanelTabs };
    });
    
    setActivePanelTab(prev => ({
      ...prev,
      [panel]: prev[panel] ? prev[panel].length : 0
    }));
  }, []);
  
  const closeTab = useCallback((panel, index) => {
    setActiveTabs(prev => {
        const newTabs = prev[panel].filter((_, i) => i !== index);
        return {...prev, [panel]: newTabs};
    });
    
    setActivePanelTab(prev => {
        if (index === prev[panel] && prev[panel] > 0) {
            return { ...prev, [panel]: prev[panel] - 1 };
        }
        if (index < prev[panel]) {
            return { ...prev, [panel]: prev[panel] - 1 };
        }
        return { ...prev, [panel]: Math.max(0, (prev[panel] ? prev[panel].length : 0) - 1) };
    });
  }, []);
  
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
        const targetTabs = [...(prev[targetPanel] || []), tabToMove];
        return {
            ...prev,
            [fromPanel]: sourceTabs,
            [targetPanel]: targetTabs
        };
    });
    
    setActivePanelTab(prev => {
        const newActive = {...prev};
        if (fromIndex < prev[fromPanel]) {
            newActive[fromPanel] = Math.max(0, prev[fromPanel] - 1);
        } else if(fromIndex === prev[fromPanel]) {
            newActive[fromPanel] = Math.max(0, prev[fromPanel].length - 2);
        }
        
        newActive[targetPanel] = (activeTabs[targetPanel]?.length || 0);

        return newActive;
    });

    setDraggedTab(null);
  }, [draggedTab, activeTabs]);

  const stopDrag = useCallback(() => {
    setDraggedTab(null);
  }, []);

  const isPanelVisible = (panel) => activeTabs[panel] && activeTabs[panel].length > 0;

  return (
    <div className="h-screen flex bg-[#1f1f1f] text-[#ede9e6] font-sans overflow-hidden">
      <ActivityBar />
      
      <div className="flex-1 flex overflow-hidden">
        {isPanelVisible('left') && (
          <Panel 
            position="left" 
            size={panelSizes.left}
            setPanelSizes={setPanelSizes}
            onDrop={() => handleDrop('left')}
          >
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
          </Panel>
        )}

        <div className="flex-1 flex flex-col min-w-0" onDragOver={(e) => e.preventDefault()} onDrop={() => handleDrop('center')}>
            <div className='flex-1 min-h-0'>
              {isPanelVisible('center') && (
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
            {isPanelVisible('bottom') && (
              <Panel 
                position="bottom" 
                size={panelSizes.bottom}
                setPanelSizes={setPanelSizes}
                onDrop={() => handleDrop('bottom')}
              >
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
              </Panel>
            )}
        </div>

        {isPanelVisible('right') && (
          <Panel 
            position="right" 
            size={panelSizes.right}
            setPanelSizes={setPanelSizes}
            onDrop={() => handleDrop('right')}
          >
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
          </Panel>
        )}
      </div>

      <DragOverlay draggedTab={draggedTab} />
    </div>
  );
};

export default App;
