import { useState, useEffect } from 'react';
import { Email } from '../types/email';
import { mockEmails } from '../data/mockEmails';

export function useEmails() {
  const [emails, setEmails] = useState<Email[]>(mockEmails);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [selectedFolder, setSelectedFolder] = useState('inbox');

  const filteredEmails = emails.filter(email => {
    if (selectedFolder === 'starred') {
      return email.isStarred;
    }
    return email.folder === selectedFolder;
  });

  const markAsRead = (emailId: string) => {
    setEmails(prevEmails => 
      prevEmails.map(email => 
        email.id === emailId ? { ...email, isRead: true } : email
      )
    );
  };

  const toggleStar = (emailId: string) => {
    setEmails(prevEmails => 
      prevEmails.map(email => 
        email.id === emailId ? { ...email, isStarred: !email.isStarred } : email
      )
    );
  };

  const deleteEmail = (emailId: string) => {
    setEmails(prevEmails => 
      prevEmails.map(email => 
        email.id === emailId ? { ...email, folder: 'trash' as const } : email
      )
    );
  };

  const sendEmail = (emailData: Omit<Email, 'id' | 'timestamp' | 'isRead' | 'folder'>) => {
    const newEmail: Email = {
      ...emailData,
      id: Date.now().toString(),
      timestamp: new Date(),
      isRead: true,
      folder: 'sent',
    };
    setEmails(prevEmails => [...prevEmails, newEmail]);
  };

  return {
    emails: filteredEmails,
    selectedEmail,
    selectedFolder,
    setSelectedEmail,
    setSelectedFolder,
    markAsRead,
    toggleStar,
    deleteEmail,
    sendEmail,
  };
}