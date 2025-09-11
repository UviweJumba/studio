'use client';
import { tabTypes } from './tabTypes';

export function DragOverlay({ draggedTab }) {
    if (!draggedTab) return null;

    return (
        <div 
            className="fixed inset-0 z-50 pointer-events-none"
            onMouseMove={(e) => {
                const overlay = e.currentTarget.querySelector('.drag-element');
                if (overlay) {
                    overlay.style.transform = `translate(${e.clientX + 15}px, ${e.clientY + 15}px)`;
                }
            }}
        >
            <div className="drag-element absolute top-0 left-0 bg-gray-800 border border-gray-600 rounded-lg p-2 shadow-2xl">
                <div className="flex items-center">
                    <span className="mr-2">{tabTypes.find(t => t.id === draggedTab?.type)?.icon || '📄'}</span>
                    <span>{draggedTab?.title}</span>
                </div>
            </div>
        </div>
    );
}
