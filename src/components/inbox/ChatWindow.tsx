import React from 'react';
import { Send, Phone, MoreVertical, Bot, User, Paperclip, Smile } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'agent' | 'bot';
    timestamp: string;
}

const messages: Message[] = [
    { id: '1', text: 'Hi, I need help upgrading my plan.', sender: 'user', timestamp: '10:00 AM' },
    { id: '2', text: 'Hello! I can help you with that. Which plan are you interested in?', sender: 'bot', timestamp: '10:00 AM' },
    { id: '3', text: 'I am looking at the Enterprise plan.', sender: 'user', timestamp: '10:01 AM' },
    { id: '4', text: 'Great choice! Let me connect you with a sales agent to discuss details.', sender: 'bot', timestamp: '10:01 AM' },
    { id: '5', text: 'Hi Alice, I see you are interested in Enterprise. What specific features do you need?', sender: 'agent', timestamp: '10:02 AM' },
];

export function ChatWindow() {
    return (
        <div className="flex flex-col h-full bg-background">
            {/* Header */}
            <div className="h-16 border-b flex items-center justify-between px-6 bg-card">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold">
                        AF
                    </div>
                    <div>
                        <h3 className="font-semibold text-sm">Alice Freeman</h3>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <span className="block h-2 w-2 rounded-full bg-green-500"></span>
                            Online
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-2 rounded-md hover:bg-secondary text-muted-foreground">
                        <Phone className="h-4 w-4" />
                    </button>
                    <button className="p-2 rounded-md hover:bg-secondary text-muted-foreground">
                        <MoreVertical className="h-4 w-4" />
                    </button>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-secondary/20">
                {messages.map((msg) => (
                    <div key={msg.id} className={cn("flex flex-col max-w-[70%]", msg.sender === 'user' ? "ml-auto items-end" : "mr-auto items-start")}>
                        <div className="flex items-center gap-2 mb-1">
                            {msg.sender === 'bot' && <Bot className="h-3 w-3 text-primary" />}
                            {msg.sender === 'agent' && <User className="h-3 w-3 text-purple-600" />}
                            <span className="text-xs text-muted-foreground capitalize">{msg.sender} • {msg.timestamp}</span>
                        </div>
                        <div className={cn(
                            "px-4 py-2 rounded-lg text-sm",
                            msg.sender === 'user'
                                ? "bg-primary text-primary-foreground rounded-tr-none"
                                : msg.sender === 'bot'
                                    ? "bg-card border shadow-sm rounded-tl-none"
                                    : "bg-purple-100 text-purple-900 border border-purple-200 rounded-tl-none dark:bg-purple-900/20 dark:text-purple-100 dark:border-purple-800"
                        )}>
                            {msg.text}
                        </div>
                    </div>
                ))}
            </div>

            {/* Input */}
            <div className="p-4 bg-card border-t">
                <div className="flex items-center gap-2 bg-secondary/50 p-2 rounded-lg border focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all">
                    <button className="p-2 text-muted-foreground hover:text-foreground">
                        <Paperclip className="h-5 w-5" />
                    </button>
                    <input
                        type="text"
                        placeholder="Type a message or / for template..."
                        className="flex-1 bg-transparent border-none focus:outline-none text-sm"
                    />
                    <button className="p-2 text-muted-foreground hover:text-foreground">
                        <Smile className="h-5 w-5" />
                    </button>
                    <button className="p-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
                        <Send className="h-4 w-4" />
                    </button>
                </div>
                <div className="mt-2 text-xs text-muted-foreground flex items-center justify-between">
                    <span>Press Enter to send</span>
                    <span>AI Copilot Active ✨</span>
                </div>
            </div>
        </div>
    );
}
