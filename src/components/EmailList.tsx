import React from 'react';
import { Star, Paperclip, AlertCircle } from 'lucide-react';
import { Email } from '../types/email';

interface EmailListProps {
  emails: Email[];
  selectedEmail: Email | null;
  onEmailSelect: (email: Email) => void;
  onToggleStar: (emailId: string) => void;
}

export function EmailList({ emails, selectedEmail, onEmailSelect, onToggleStar }: EmailListProps) {
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = diff / (1000 * 60 * 60);
    
    if (hours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      primary: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
      social: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
      promotions: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
      updates: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
      forums: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    };
    return colors[category as keyof typeof colors] || colors.primary;
  };

  if (emails.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500 dark:text-gray-400">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8" />
          </div>
          <p className="text-lg font-medium">No emails found</p>
          <p className="text-sm">This folder is empty</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-800/50 overflow-y-auto">
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {emails.map((email) => (
          <div
            key={email.id}
            onClick={() => onEmailSelect(email)}
            className={`p-4 hover:bg-white dark:hover:bg-gray-800 cursor-pointer transition-colors duration-150 ${
              selectedEmail?.id === email.id 
                ? 'bg-white dark:bg-gray-800 border-l-4 border-blue-500' 
                : 'bg-transparent'
            } ${!email.isRead ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex items-center space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleStar(email.id);
                  }}
                  className={`transition-colors duration-200 ${
                    email.isStarred 
                      ? 'text-yellow-500 hover:text-yellow-600' 
                      : 'text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300'
                  }`}
                >
                  <Star className={`w-4 h-4 ${email.isStarred ? 'fill-current' : ''}`} />
                </button>
                
                {email.priority === 'high' && (
                  <div className="w-2 h-2 bg-red-500 rounded-full" title="High priority" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-2">
                    <p className={`text-sm truncate font-medium ${
                      !email.isRead 
                        ? 'text-gray-900 dark:text-white' 
                        : 'text-gray-700 dark:text-gray-300'
                    }`}>
                      {email.from.name}
                    </p>
                    
                    <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${getCategoryColor(email.category)}`}>
                      {email.category}
                    </span>
                  </div>
                  
                  <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                    {formatTime(email.timestamp)}
                  </span>
                </div>

                <h3 className={`text-sm mb-1 truncate ${
                  !email.isRead 
                    ? 'font-semibold text-gray-900 dark:text-white' 
                    : 'font-medium text-gray-800 dark:text-gray-200'
                }`}>
                  {email.subject}
                </h3>

                {email.aiSummary && (
                  <p className="text-xs text-blue-600 dark:text-blue-400 mb-1 line-clamp-2">
                    AI: {email.aiSummary}
                  </p>
                )}

                <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                  {email.body.substring(0, 120)}...
                </p>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center space-x-2">
                    {email.aiSentiment && (
                      <span className={`px-1.5 py-0.5 text-xs rounded font-medium ${
                        email.aiSentiment === 'positive' 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300'
                          : email.aiSentiment === 'negative'
                          ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-300'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                      }`}>
                        {email.aiSentiment}
                      </span>
                    )}
                  </div>

                  {!email.isRead && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}