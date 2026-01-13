import React from 'react';
import { ConversationList } from '../components/inbox/ConversationList';
import { ChatWindow } from '../components/inbox/ChatWindow';

export function Inbox() {
    return (
        <div className="flex h-full animate-in fade-in duration-300">
            <div className="w-80 border-r flex-shrink-0">
                <ConversationList />
            </div>
            <div className="flex-1 min-w-0">
                <ChatWindow />
            </div>
            <div className="w-72 border-l bg-secondary/10 hidden xl:block p-4">
                <div className="text-sm font-semibold mb-4">Contact Details</div>
                <div className="h-20 w-20 bg-red-100 rounded-full text-red-600 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    AF
                </div>
                <div className="text-center mb-6">
                    <div className="font-semibold">Alice Freeman</div>
                    <div className="text-muted-foreground text-sm">+1 (555) 123-4567</div>
                </div>

                <div className="space-y-4">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tags</div>
                    <div className="flex flex-wrap gap-2">
                        <span className="text-xs bg-secondary px-2 py-1 rounded-md">Sales</span>
                        <span className="text-xs bg-secondary px-2 py-1 rounded-md">High Priority</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
