import React from 'react';
import { Search, Filter, Circle } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Conversation {
    id: string;
    name: string;
    lastMessage: string;
    time: string;
    unread: number;
    status: 'open' | 'closed';
    platform: 'whatsapp';
    tags: string[];
}

const conversations: Conversation[] = [
    {
        id: '1',
        name: 'Alice Freeman',
        lastMessage: 'I would like to upgrade my plan.',
        time: '2m',
        unread: 1,
        status: 'open',
        platform: 'whatsapp',
        tags: ['Sales', 'High Priority']
    },
    {
        id: '2',
        name: 'Bob Smith',
        lastMessage: 'Thanks for the help!',
        time: '1h',
        unread: 0,
        status: 'closed',
        platform: 'whatsapp',
        tags: ['Support']
    },
    {
        id: '3',
        name: 'Charlie Brown',
        lastMessage: 'When is my appointment?',
        time: '3h',
        unread: 2,
        status: 'open',
        platform: 'whatsapp',
        tags: ['Booking']
    },
];

export function ConversationList() {
    const [selectedId, setSelectedId] = React.useState('1');

    return (
        <div className="flex flex-col h-full border-r bg-card">
            <div className="p-4 border-b space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-lg">Inbox</h2>
                    <button className="text-muted-foreground hover:text-foreground">
                        <Filter className="h-4 w-4" />
                    </button>
                </div>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search messages..."
                        className="h-9 w-full rounded-md border border-input bg-transparent pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                </div>
            </div>
            <div className="flex-1 overflow-y-auto">
                {conversations.map((conv) => (
                    <div
                        key={conv.id}
                        onClick={() => setSelectedId(conv.id)}
                        className={cn(
                            "p-4 border-b cursor-pointer hover:bg-secondary/50 transition-colors",
                            selectedId === conv.id ? "bg-secondary/80 border-l-4 border-l-primary" : "border-l-4 border-l-transparent"
                        )}
                    >
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="font-medium text-sm">{conv.name}</h3>
                            <span className="text-xs text-muted-foreground">{conv.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-1 mb-2">{conv.lastMessage}</p>
                        <div className="flex items-center gap-2">
                            {conv.tags.map(tag => (
                                <span key={tag} className="text-[10px] bg-secondary px-2 py-0.5 rounded-full text-secondary-foreground font-medium">
                                    {tag}
                                </span>
                            ))}
                            {conv.unread > 0 && (
                                <span className="ml-auto h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                                    {conv.unread}
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
