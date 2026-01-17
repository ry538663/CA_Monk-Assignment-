import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog, type NewBlog } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Plus, X } from "lucide-react";

interface CreateBlogFormProps {
    onSuccess: () => void;
    onCancel: () => void;
}

export function CreateBlogForm({ onSuccess, onCancel }: CreateBlogFormProps) {
    const queryClient = useQueryClient();
    const [formData, setFormData] = useState<NewBlog>({
        title: "",
        category: [],
        description: "",
        date: new Date().toISOString(),
        coverImage: "",
        content: "",
    });
    const [newTag, setNewTag] = useState("");

    const createMutation = useMutation({
        mutationFn: createBlog,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
            onSuccess();
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createMutation.mutate({
            ...formData,
            date: new Date().toISOString()
        });
    };

    const addTag = () => {
        if (newTag.trim() && !formData.category.includes(newTag.trim().toUpperCase())) {
            setFormData(prev => ({ ...prev, category: [...prev.category, newTag.trim().toUpperCase()] }));
            setNewTag("");
        }
    };

    const removeTag = (tag: string) => {
        setFormData(prev => ({ ...prev, category: prev.category.filter(t => t !== tag) }));
    };

    return (
        <div className="p-8 h-full overflow-y-auto">
            <Card className="max-w-2xl mx-auto">
                <form onSubmit={handleSubmit}>
                    <CardHeader>
                        <CardTitle>Create New Article</CardTitle>
                        <CardDescription>Share your insights with the community</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Title</label>
                            <Input
                                placeholder="Article Title"
                                required
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Cover Image URL</label>
                                <Input
                                    placeholder="https://..."
                                    required
                                    value={formData.coverImage}
                                    onChange={e => setFormData({ ...formData, coverImage: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Categories</label>
                            <div className="flex gap-2 mb-2 flex-wrap">
                                {formData.category.map(tag => (
                                    <Badge key={tag} variant="secondary" className="gap-1 pl-2">
                                        {tag}
                                        <X className="w-3 h-3 cursor-pointer hover:text-destructive" onClick={() => removeTag(tag)} />
                                    </Badge>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <Input
                                    value={newTag}
                                    onChange={e => setNewTag(e.target.value)}
                                    placeholder="Add category (e.g. TECH)"
                                    onKeyDown={e => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            addTag();
                                        }
                                    }}
                                />
                                <Button type="button" variant="outline" onClick={addTag} size="icon">
                                    <Plus className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Description</label>
                            <Textarea
                                placeholder="Short summary..."
                                required
                                maxLength={200}
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                            />
                            <p className="text-xs text-muted-foreground text-right">{formData.description.length}/200</p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Content</label>
                            <Textarea
                                className="min-h-[200px] font-mono text-sm"
                                placeholder="Write your article content here..."
                                required
                                value={formData.content}
                                onChange={e => setFormData({ ...formData, content: e.target.value })}
                            />
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end gap-2">
                        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
                        <Button type="submit" disabled={createMutation.isPending}>
                            {createMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Publish Article
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
