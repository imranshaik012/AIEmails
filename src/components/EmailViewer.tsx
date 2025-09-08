import React, { useEffect } from 'react';
import { ArrowLeft, Star, Archive, Trash2, Reply, ReplyAll, Forward, Bot, Sparkles } from 'lucide-react';
import { Email } from '../types/email';

interface EmailViewerProps {
  email: Email | null;
  onBack: () => void;
  onToggleStar: (emailId: string) => void;
  onDelete: (emailId: string) => void;
  onMarkAsRead: (emailId: string) => void;
}

export function EmailViewer({ email, onBack, onToggleStar, onDelete, onMarkAsRead }: EmailViewerProps) {
  useEffect(() => {
    if (email && !email.isRead) {
      onMarkAsRead(email.id);
    }
  }, [email, onMarkAsRead]);

  if (!email) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bot className="w-8 h-8" />
          </div>
          <p className="text-lg font-medium">Select an email</p>
          <p className="text-sm">Choose an email from the list to view it here</p>
        </div>
      </div>
    );
  }

  const formatDateTime = (date: Date) => {
    return date.toLocaleString([], {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex-1 bg-white dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onBack}
            className="lg:hidden flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onToggleStar(email.id)}
              className={`p-2 rounded-lg transition-colors ${
                email.isStarred 
                  ? 'text-yellow-500 hover:text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20' 
                  : 'text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <Star className={`w-4 h-4 ${email.isStarred ? 'fill-current' : ''}`} />
            </button>
            
            <button className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
              <Archive className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => onDelete(email.id)}
              className="p-2 rounded-lg text-gray-400 hover:text-red-600 dark:text-gray-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{email.subject}</h1>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{email.from.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{email.from.email}</p>
              </div>
              
              {email.priority === 'high' && (
                <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300 font-medium">
                  High Priority
                </span>
              )}
            </div>
            
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {formatDateTime(email.timestamp)}
              </p>
              {email.aiSentiment && (
                <p className={`text-xs font-medium ${
                  email.aiSentiment === 'positive' 
                    ? 'text-green-600 dark:text-green-400'
                    : email.aiSentiment === 'negative'
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-gray-600 dark:text-gray-400'
                }`}>
                  {email.aiSentiment} sentiment
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AI Summary */}
      {email.aiSummary && (
        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1">AI Summary</p>
              <p className="text-sm text-blue-800 dark:text-blue-200">{email.aiSummary}</p>
            </div>
          </div>
        </div>
      )}

      {/* Email Body */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl">
          <div className="prose prose-gray dark:prose-invert max-w-none">
            {email.body.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="border-t border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
              <Reply className="w-4 h-4" />
              <span>Reply</span>
            </button>
            
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors">
              <ReplyAll className="w-4 h-4" />
              <span>Reply All</span>
            </button>
            
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors">
              <Forward className="w-4 h-4" />
              <span>Forward</span>
            </button>
          </div>

          <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-medium transition-all duration-200">
            <Bot className="w-4 h-4" />
            <span>AI Assist</span>
          </button>
        </div>
      </div>
    </div>
  );
}