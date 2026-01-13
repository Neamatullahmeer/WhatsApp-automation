import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface ConfigProps {
    data: any;
    onChange: (data: any) => void;
}

export function IntentConfig({ data, onChange }: ConfigProps) {
    const config = data.config || {};
    const intents = config.intents || [];

    const handleChange = (field: string, value: any) => {
        onChange({
            ...data,
            config: {
                ...config,
                [field]: value
            }
        });
    };

    const addIntent = () => {
        handleChange('intents', [...intents, `new_intent_${intents.length + 1}`]);
    };

    const removeIntent = (index: number) => {
        const newIntents = [...intents];
        newIntents.splice(index, 1);
        handleChange('intents', newIntents);
    };

    const updateIntent = (index: number, value: string) => {
        const newIntents = [...intents];
        newIntents[index] = value;
        handleChange('intents', newIntents);
    };

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Model Confidence Threshold</label>
                <div className="flex items-center gap-4">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={config.threshold || 75}
                        onChange={(e) => handleChange('threshold', parseInt(e.target.value))}
                        className="flex-1"
                    />
                    <span className="text-sm font-mono">{config.threshold || 75}%</span>
                </div>
            </div>

            <div>
                <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-medium text-muted-foreground">Intents</label>
                    <button onClick={addIntent} className="p-1 hover:bg-secondary rounded text-primary">
                        <Plus className="h-3 w-3" />
                    </button>
                </div>
                <div className="space-y-2">
                    {intents.map((intent: string, i: number) => (
                        <div key={i} className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground font-mono">#</span>
                            <input
                                type="text"
                                value={intent}
                                onChange={(e) => updateIntent(i, e.target.value)}
                                className="flex-1 h-8 rounded-md border bg-transparent px-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                            <button onClick={() => removeIntent(i)} className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded">
                                <Trash2 className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                    {intents.length === 0 && (
                        <p className="text-xs text-muted-foreground italic text-center py-2">No intents defined.</p>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-2">
                <input
                    type="checkbox"
                    id="fallback_llm"
                    checked={config.fallbackToLLM}
                    onChange={(e) => handleChange('fallbackToLLM', e.target.checked)}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label htmlFor="fallback_llm" className="text-sm">Fallback to LLM if no match</label>
            </div>
        </div>
    );
}
