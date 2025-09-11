'use client';
import React, { useCallback } from 'react';

export const Panel = ({ position, children, isCollapsed, size, setPanelSizes, onDrop }) => {
    
    const handleMouseDown = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const startX = e.clientX;
        const startY = e.clientY;
        const startWidth = size;
        const startHeight = size;

        const handleMouseMove = (moveEvent) => {
            if (position === 'left') {
                const newWidth = Math.max(200, Math.min(800, startWidth + moveEvent.clientX - startX));
                setPanelSizes(prev => ({ ...prev, left: newWidth }));
            } else if (position === 'right') {
                const newWidth = Math.max(200, Math.min(800, startWidth - (moveEvent.clientX - startX)));
                setPanelSizes(prev => ({ ...prev, right: newWidth }));
            } else if (position === 'bottom') {
                const newHeight = Math.max(100, Math.min(600, startHeight - (moveEvent.clientY - startY)));
                setPanelSizes(prev => ({ ...prev, bottom: newHeight }));
            }
        };

        const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    }, [position, size, setPanelSizes]);


    const isHorizontal = position === 'bottom';
    const style = {
      [isHorizontal ? 'height' : 'width']: isCollapsed ? 0 : size,
      transition: 'width 0.2s ease, height 0.2s ease',
    };

    return (
        <div 
            className={`relative flex-shrink-0 bg-[#252526] ${isCollapsed ? 'border-none' : ''}`} 
            style={style}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.stopPropagation();
              onDrop();
            }}
        >
            {!isCollapsed && (
                <div className="h-full w-full flex flex-col">
                    {children}
                </div>
            )}
            {position !== 'center' && !isCollapsed && (
                <div
                    onMouseDown={handleMouseDown}
                    className={`absolute z-10 
                        ${isHorizontal 
                            ? 'cursor-row-resize h-1.5 left-0 right-0 -top-0.5 bg-transparent hover:bg-[#007acc]' 
                            : 'cursor-col-resize w-1.5 top-0 bottom-0 bg-transparent hover:bg-[#007acc]'
                        }
                        ${position === 'left' ? '-right-0.5' : '-left-0.5'}
                    `}
                />
            )}
        </div>
    );
};
