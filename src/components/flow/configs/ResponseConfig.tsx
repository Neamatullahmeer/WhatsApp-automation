import React from 'react';
import { Image, Paperclip, Smile } from 'lucide-react';

interface ConfigProps {
    data: any;
    onChange: (data: any) => void;
}

export function ResponseConfig({ data, onChange }: ConfigProps) {
    const config = data.config || {};

    const handleChange = (field: string, value: any) => {
        onChange({
            ...data,
            config: {
                ...config,
                [field]: value
            }
        });
    };

    return (
        <div className="space-y-4">
            <div className="space-y-3">
                <label className="block text-xs font-medium text-muted-foreground">Message Content</label>
                <textarea
                    className="w-full rounded-md border bg-transparent p-3 text-sm h-32 resize-none focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Enter message text..."
                    value={config.message || ''}
                    onChange={(e) => handleChange('message', e.target.value)}
                ></textarea>

                <div className="flex gap-2 border-t pt-2">
                    <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded">
                        <Smile className="h-4 w-4" />
                    </button>
                    <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded">
                        <Image className="h-4 w-4" />
                    </button>
                    <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded">
                        <Paperclip className="h-4 w-4" />
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                    <div>
                        <label className="block text-xs font-medium text-muted-foreground mb-1.5">Tone</label>
                        <select
                            className="w-full h-8 rounded-md border bg-transparent px-2 text-xs focus:ring-1 focus:ring-primary"
                            value={config.tone || 'friendly'}
                            onChange={(e) => handleChange('tone', e.target.value)}
                        >
                            <option value="friendly">Friendly</option>
                            <option value="professional">Professional</option>
                            <option value="urgent">Urgent</option>
                            <option value="empathetic">Empathetic</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-muted-foreground mb-1.5">Goal</label>
                        <select
                            className="w-full h-8 rounded-md border bg-transparent px-2 text-xs focus:ring-1 focus:ring-primary"
                            value={config.goal || 'inform'}
                            onChange={(e) => handleChange('goal', e.target.value)}
                        >
                            <option value="inform">Inform</option>
                            <option value="book_meeting">Book Meeting</option>
                            <option value="get_reply">Get Reply</option>
                            <option value="close_sale">Close Sale</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <label className="block text-xs font-medium text-muted-foreground">Message Type</label>
                <div className="grid grid-cols-2 gap-2">
                    {['Text', 'Image', 'Video', 'Template'].map(type => (
                        <button
                            key={type}
                            onClick={() => handleChange('mediaType', type.toLowerCase())}
                            className={`text-xs border rounded py-1.5 ${config.mediaType === type.toLowerCase() ? 'bg-primary text-primary-foreground border-primary' : 'bg-transparent hover:bg-secondary'}`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
