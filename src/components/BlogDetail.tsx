import { useQuery } from "@tanstack/react-query";
import { fetchBlogById } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Share2, ThumbsUp, MessageSquare } from 'lucide-react';

interface BlogDetailProps {
    blogId?: string;
}

export function BlogDetail({ blogId }: BlogDetailProps) {
    const { data: blog, isLoading, isError } = useQuery({
        queryKey: ['blog', blogId],
        queryFn: () => fetchBlogById(blogId!),
        enabled: !!blogId,
    });

    if (!blogId) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground bg-slate-50/50 dark:bg-slate-900/20">
                <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                    <span className="text-2xl">📝</span>
                </div>
                <p className="text-xl font-semibold mb-1 text-foreground">Select an Article</p>
                <p className="text-sm opacity-60">Choose a post from the sidebar to start reading</p>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="p-8 space-y-8 max-w-4xl mx-auto">
                <Skeleton className="w-full aspect-video rounded-2xl" />
                <div className="space-y-4">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <div className="flex gap-4 pt-4">
                        <Skeleton className="h-12 w-full" />
                    </div>
                </div>
            </div>
        );
    }

    if (isError || !blog) {
        return (
            <div className="h-full flex items-center justify-center text-destructive">
                <p>Error loading blog content.</p>
            </div>
        );
    }

    const readTime = Math.ceil(blog.content.split(' ').length / 200) + ' min read';

    return (
        <div className="h-full overflow-y-auto bg-background animate-in fade-in duration-300">
            {/* Full Width Hero Image Container */}
            <div className="w-full aspect-video relative">
                <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://placehold.co/1200x600?text=CA+Monk+Blog';
                    }}
                />

            </div>

            <div className="px-8">
                {/* Main Content Card/Wrapper */}
                <div className="bg-background pt-8 pb-12">

                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-4 text-xs font-bold tracking-widest uppercase text-[#5D5FEF]">
                            {blog.category[0]}
                            <span className="text-muted-foreground/40">•</span>
                            <span className="text-muted-foreground font-medium normal-case tracking-normal">{readTime}</span>
                        </div>

                        <h1 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.1]">
                            {blog.title}
                        </h1>

                        <Button className="bg-[#5D5FEF] hover:bg-[#4b4ddb] text-white rounded-lg px-6 h-10 gap-2 font-semibold">
                            <Share2 className="h-4 w-4" />
                            Share Article
                        </Button>
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-3 border-y border-border/60 py-5 mb-10 bg-slate-50/50 dark:bg-slate-900/20 rounded-lg sm:bg-transparent sm:dark:bg-transparent">
                        <div className="text-center sm:text-left px-4 border-r border-border/60 last:border-0 sm:pl-0">
                            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold mb-1">Category</p>
                            <p className="font-semibold text-sm">{blog.category.join(' & ')}</p>
                        </div>
                        <div className="text-center sm:text-left px-4 border-r border-border/60 last:border-0">
                            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold mb-1">Read Time</p>
                            <p className="font-semibold text-sm">{readTime.replace('read', 'Mins')}</p>
                        </div>
                        <div className="text-center sm:text-left px-4 border-r border-border/60 last:border-0 sm:border-0">
                            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold mb-1">Date</p>
                            <p className="font-semibold text-sm">{new Date(blog.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                        </div>
                    </div>

                    {/* Article Content */}
                    <article className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-heading prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-p:text-lg prose-p:leading-8 prose-p:text-muted-foreground/90 prose-blockquote:border-l-[#5D5FEF] prose-blockquote:bg-[#5D5FEF]/5 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic">
                        <div className="lead text-xl text-foreground font-medium mb-8">
                            {/* Simulate an intro paragraph if description isn't enough, but description is good */}
                            {blog.description}
                        </div>
                        <div className="whitespace-pre-wrap font-sans">
                            {blog.content}
                        </div>
                    </article>

                    {/* Footer Author Section */}
                    <div className="mt-16 pt-8 border-t flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                <img src="https://ui-avatars.com/api/?name=Arjun+Mehta&background=random" alt="Author" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-foreground">Written by Arjun Mehta</p>
                                <p className="text-xs text-muted-foreground">Senior Financial Analyst</p>
                            </div>
                        </div>
                        <div className="flex gap-4 text-muted-foreground">
                            <Button variant="ghost" size="icon" className="hover:text-[#5D5FEF] hover:bg-[#5D5FEF]/10">
                                <ThumbsUp className="h-5 w-5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="hover:text-[#5D5FEF] hover:bg-[#5D5FEF]/10">
                                <MessageSquare className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
