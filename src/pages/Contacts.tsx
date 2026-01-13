import React from 'react';
import { Search, Filter, MoreHorizontal, User, Mail, Phone, Calendar } from 'lucide-react';

const contacts = [
    { id: 1, name: 'Alice Freeman', email: 'alice@example.com', phone: '+1 (555) 123-4567', lastActive: '2 min ago', tags: ['Sales', 'High Priority'] },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', phone: '+1 (555) 987-6543', lastActive: '1 hr ago', tags: ['Support'] },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', phone: '+1 (555) 555-5555', lastActive: '3 hrs ago', tags: ['Booking'] },
    { id: 4, name: 'Diana Prince', email: 'diana@example.com', phone: '+1 (555) 111-2222', lastActive: '1 day ago', tags: ['VIP'] },
    { id: 5, name: 'Evan Wright', email: 'evan@example.com', phone: '+1 (555) 333-4444', lastActive: '2 days ago', tags: ['Lead'] },
];

export function Contacts() {
    return (
        <div className="space-y-6 overflow-y-auto p-6 h-full">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Contacts</h2>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 border bg-background px-4 py-2 rounded-md hover:bg-muted">
                        <Filter className="h-4 w-4 text-muted-foreground" />
                        Filter
                    </button>
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90">
                        Add Contact
                    </button>
                </div>
            </div>

            <div className="rounded-xl border bg-card text-card-foreground shadow">
                <div className="p-4 border-b">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search contacts by name, email, or phone..."
                            className="h-9 w-full rounded-md border border-input bg-transparent pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                    </div>
                </div>
                <div className="relative w-full overflow-auto">
                    <table className="w-full caption-bottom text-sm text-left">
                        <thead className="[&_tr]:border-b">
                            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Name</th>
                                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Contact Info</th>
                                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Tags</th>
                                <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Last Active</th>
                                <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {contacts.map((contact) => (
                                <tr key={contact.id} className="border-b transition-colors hover:bg-muted/50 cursor-pointer">
                                    <td className="p-4 align-middle font-medium">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">
                                                {contact.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            {contact.name}
                                        </div>
                                    </td>
                                    <td className="p-4 align-middle">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <Mail className="h-3 w-3" />
                                                {contact.email}
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <Phone className="h-3 w-3" />
                                                {contact.phone}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 align-middle">
                                        <div className="flex flex-wrap gap-1">
                                            {contact.tags.map(tag => (
                                                <span key={tag} className="inline-flex items-center rounded-md border border-transparent bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="p-4 align-middle text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-3 w-3" />
                                            {contact.lastActive}
                                        </div>
                                    </td>
                                    <td className="p-4 align-middle text-right">
                                        <button className="p-2 hover:bg-secondary rounded-md">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
