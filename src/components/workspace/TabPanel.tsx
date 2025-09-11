'use client';
import { useState, useEffect, useRef } from 'react';
import { renderTabContent } from './TabContentRenderer';
import { tabTypes } from './tabTypes';
import { X, Plus } from 'lucide-react';

export const TabPanel = ({ panelKey, tabs, activeIndex, onTabChange, onAddTab, onCloseTab, onDragStart, onDragEnd }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="flex flex-col h-full bg-[#252526] border-t border-[#3e3e3e]">
            <div className="flex items-center bg-[#2d2d2d] flex-shrink-0">
                {tabs.map((tab, index) => (
                    <div
                        key={tab.id}
                        className={`flex items-center px-3 py-2 text-sm cursor-pointer border-r border-[#3e3e3e] ${
                            activeIndex === index ? 'bg-[#1e1e1e] text-white' : 'text-gray-400 hover:text-white hover:bg-[#3c3c3c]'
                        }`}
                        onClick={() => onTabChange(index)}
                        draggable
                        onDragStart={(e) => {
                            e.dataTransfer.effectAllowed = 'move';
                            onDragStart(panelKey, index);
                        }}
                        onDragEnd={onDragEnd}
                    >
                        <span className="mr-2">{tabTypes.find(t => t.id === tab.type)?.icon || '📄'}</span>
                        <span>{tab.title}</span>
                        {tabs.length > 1 && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onCloseTab(panelKey, index);
                                }}
                                className="ml-2 hover:bg-gray-600 rounded p-0.5"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        )}
                    </div>
                ))}
                <div className="relative" ref={menuRef}>
                    <button
                        className="flex items-center px-3 py-1 text-sm text-gray-400 hover:text-white hover:bg-[#3c3c3c]"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                    {menuOpen && (
                        <div
                            className="absolute top-full left-0 mt-1 bg-[#2d2d2d] border border-[#3e3e3e] rounded shadow-lg z-20"
                        >
                            {tabTypes.map(type => (
                                <button
                                    key={type.id}
                                    className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-[#3c3c3c] hover:text-white"
                                    onClick={() => {
                                        onAddTab(panelKey, type.id);
                                        setMenuOpen(false);
                                    }}
                                >
                                    <span className="mr-2">{type.icon}</span>{type.name}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <div className="flex-1 overflow-auto bg-[#1e1e1e]">
                {renderTabContent(tabs[activeIndex])}
            </div>
        </div>
    );
};
