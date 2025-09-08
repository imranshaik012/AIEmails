import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { EmailList } from './components/EmailList';
import { EmailViewer } from './components/EmailViewer';
import { ComposeModal } from './components/ComposeModal';
import { useEmails } from './hooks/useEmails';

function App() {
  const {
    emails,
    selectedEmail,
    selectedFolder,
    setSelectedEmail,
    setSelectedFolder,
    markAsRead,
    toggleStar,
    deleteEmail,
    sendEmail,
  } = useEmails();

  const [isComposeOpen, setIsComposeOpen] = useState(false);

  const handleEmailSelect = (email: typeof selectedEmail) => {
    setSelectedEmail(email);
  };

  const handleBackToList = () => {
    setSelectedEmail(null);
  };

  return (
    <div className="h-screen bg-gray-100 dark:bg-gray-900 flex overflow-hidden">
      <Sidebar
        selectedFolder={selectedFolder}
        onFolderSelect={setSelectedFolder}
        onCompose={() => setIsComposeOpen(true)}
      />
      
      <div className="flex-1 flex overflow-hidden">
        <div className={`${selectedEmail ? 'hidden lg:block' : 'block'} w-full lg:w-96 border-r border-gray-200 dark:border-gray-700`}>
          <EmailList
            emails={emails}
            selectedEmail={selectedEmail}
            onEmailSelect={handleEmailSelect}
            onToggleStar={toggleStar}
          />
        </div>
        
        <div className={`${selectedEmail ? 'block' : 'hidden lg:block'} flex-1`}>
          <EmailViewer
            email={selectedEmail}
            onBack={handleBackToList}
            onToggleStar={toggleStar}
            onDelete={deleteEmail}
            onMarkAsRead={markAsRead}
          />
        </div>
      </div>

      <ComposeModal
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        onSend={sendEmail}
      />
    </div>
  );
}

export default App;