import React from 'react';
import { 
  Inbox, 
  Send, 
  FileText, 
  Star, 
  Trash2, 
  Settings,
  PenTool,
  Bot,
  Moon,
  Sun,
  Monitor
} from 'lucide-react';
import { folders } from '../data/mockEmails';
import { useTheme } from '../hooks/useTheme';

interface SidebarProps {
  selectedFolder: string;
  onFolderSelect: (folder: string) => void;
  onCompose: () => void;
}

const iconMap = {
  Inbox,
  Send,
  FileText,
  Star,
  Trash2,
};

export function Sidebar({ selectedFolder, onFolderSelect, onCompose }: SidebarProps) {
  const { theme, changeTheme } = useTheme();

  const getThemeIcon = () => {
    switch (theme) {
      case 'light': return Sun;
      case 'dark': return Moon;
      default: return Monitor;
    }
  };

  const cycleTheme = () => {
    const themes = ['light', 'dark', 'system'] as const;
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    changeTheme(themes[nextIndex]);
  };

  const ThemeIcon = getThemeIcon();

  return (
    <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">AI Mail</h1>
        </div>
        
        <button
          onClick={onCompose}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <PenTool className="w-4 h-4" />
          <span>Compose</span>
        </button>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {folders.map((folder) => {
            const IconComponent = iconMap[folder.icon as keyof typeof iconMap];
            const isSelected = selectedFolder === folder.id;
            
            return (
              <li key={folder.id}>
                <button
                  onClick={() => onFolderSelect(folder.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all duration-200 group ${
                    isSelected 
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300' 
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <IconComponent className={`w-5 h-5 ${isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`} />
                    <span className="font-medium">{folder.name}</span>
                  </div>
                  {folder.count > 0 && (
                    <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                      isSelected 
                        ? 'bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-blue-200'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}>
                      {folder.count}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-1">
        <button 
          onClick={cycleTheme}
          className="w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors duration-200 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <ThemeIcon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          <span className="font-medium">Theme</span>
        </button>
        
        <button className="w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors duration-200 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
          <Settings className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          <span className="font-medium">Settings</span>
        </button>
      </div>
    </div>
  );
}