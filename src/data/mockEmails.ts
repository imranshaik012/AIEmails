import { Email } from '../types/email';

export const mockEmails: Email[] = [
  {
    id: '1',
    from: { name: 'John Smith', email: 'john@company.com' },
    to: [{ name: 'You', email: 'you@company.com' }],
    subject: 'Q4 Budget Review Meeting',
    body: `Hi there,

I hope this email finds you well. I wanted to schedule a meeting to discuss the Q4 budget review. We need to go over the proposed allocations for next quarter and ensure all departments are aligned with our strategic objectives.

Could you please let me know your availability for next week? I'm thinking Tuesday or Wednesday afternoon would work best.

Looking forward to hearing from you.

Best regards,
John Smith
Finance Director`,
    timestamp: new Date('2024-01-15T10:30:00'),
    isRead: false,
    isStarred: true,
    folder: 'inbox',
    priority: 'high',
    category: 'primary',
    aiSummary: 'Meeting request for Q4 budget review, asking for availability next week (Tuesday/Wednesday afternoon)',
    aiSentiment: 'neutral'
  },
  {
    id: '2',
    from: { name: 'Sarah Johnson', email: 'sarah@marketing.com' },
    to: [{ name: 'You', email: 'you@company.com' }],
    subject: 'New Marketing Campaign Results',
    body: `Hello!

I'm excited to share the results from our latest marketing campaign. We've seen incredible engagement rates and our conversion metrics are exceeding expectations by 40%.

Key highlights:
- 125% increase in click-through rates
- 67% boost in lead generation
- 89% improvement in brand awareness

Would love to schedule a call to discuss scaling this approach for our next quarter initiatives.

Cheers,
Sarah`,
    timestamp: new Date('2024-01-15T09:15:00'),
    isRead: true,
    isStarred: false,
    folder: 'inbox',
    priority: 'normal',
    category: 'primary',
    aiSummary: 'Marketing campaign exceeded expectations with 40% better conversion, proposing scale-up discussion',
    aiSentiment: 'positive'
  },
  {
    id: '3',
    from: { name: 'LinkedIn', email: 'noreply@linkedin.com' },
    to: [{ name: 'You', email: 'you@company.com' }],
    subject: 'You have 5 new profile views',
    body: `Your profile is getting attention! 5 professionals viewed your profile this week.

See who's viewing your profile and connect with them to grow your network.`,
    timestamp: new Date('2024-01-15T08:45:00'),
    isRead: true,
    isStarred: false,
    folder: 'inbox',
    priority: 'low',
    category: 'social',
    aiSentiment: 'neutral'
  },
  {
    id: '4',
    from: { name: 'Tech Conference', email: 'events@techconf.com' },
    to: [{ name: 'You', email: 'you@company.com' }],
    subject: 'Early Bird Tickets Available - 50% Off',
    body: `Don't miss out on the biggest tech conference of the year!

Early bird tickets are now available with 50% off regular pricing. Join 10,000+ developers, designers, and tech leaders for 3 days of cutting-edge sessions.

Limited time offer - ends this Friday!`,
    timestamp: new Date('2024-01-14T16:20:00'),
    isRead: false,
    isStarred: false,
    folder: 'inbox',
    priority: 'low',
    category: 'promotions',
    aiSentiment: 'neutral'
  },
  {
    id: '5',
    from: { name: 'You', email: 'you@company.com' },
    to: [{ name: 'Mike Wilson', email: 'mike@client.com' }],
    subject: 'Project Update - Phase 2 Complete',
    body: `Hi Mike,

I'm pleased to inform you that we've successfully completed Phase 2 of the project ahead of schedule. The team has done an excellent job implementing the new features.

Next steps:
1. User acceptance testing
2. Final review session
3. Deployment to production

I'll send over the detailed report by end of day.

Best regards,
Your Name`,
    timestamp: new Date('2024-01-14T14:10:00'),
    isRead: true,
    isStarred: false,
    folder: 'sent',
    priority: 'normal',
    category: 'primary',
    aiSentiment: 'positive'
  }
];

export const folders = [
  { id: 'inbox', name: 'Inbox', icon: 'Inbox', count: 4 },
  { id: 'sent', name: 'Sent', icon: 'Send', count: 12 },
  { id: 'drafts', name: 'Drafts', icon: 'FileText', count: 2 },
  { id: 'starred', name: 'Starred', icon: 'Star', count: 1 },
  { id: 'trash', name: 'Trash', icon: 'Trash2', count: 3 },
];