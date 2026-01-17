import { useQuery } from "@tanstack/react-query";
import { fetchBlogs, type Blog } from "@/services/api";
import { BlogCard } from "@/components/BlogCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

interface BlogListProps {
    onSelectBlog: (blog: Blog) => void;
    selectedBlogId?: string;
}

export function BlogList({ onSelectBlog, selectedBlogId }: BlogListProps) {
    const { data: blogs, isLoading, isError, error, refetch } = useQuery({
        queryKey: ['blogs'],
        queryFn: fetchBlogs,
    });

    if (isLoading) {
        return (
            <div className="flex flex-col gap-4 p-4">
                {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-32 w-full rounded-xl" />
                ))}
            </div>
        );
    }

    if (isError) {
        return (
            <div className="p-4 text-center">
                <div className="text-destructive mb-2">Failed to load blogs</div>
                <p className="text-sm text-muted-foreground mb-4">{(error as Error).message}</p>
                <Button onClick={() => refetch()}>Retry</Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full overflow-y-auto divide-y divide-border/40">
            {blogs?.map((blog) => (
                <BlogCard
                    key={blog.id}
                    blog={blog}
                    onClick={onSelectBlog}
                    isSelected={selectedBlogId === blog.id}
                />
            ))}
        </div>
    );
}
