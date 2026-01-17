import type { Blog } from "@/services/api";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, GraduationCap, Scale, Wrench, FileText } from "lucide-react";

interface BlogCardProps {
    blog: Blog;
    onClick: (blog: Blog) => void;
    isSelected?: boolean;
}

const getCategoryIcon = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes('finance')) return <TrendingUp className="h-3 w-3" />;
    if (cat.includes('career')) return <GraduationCap className="h-3 w-3" />;
    if (cat.includes('regulations') || cat.includes('audit')) return <Scale className="h-3 w-3" />;
    if (cat.includes('skills')) return <Wrench className="h-3 w-3" />;
    return <FileText className="h-3 w-3" />;
}

export function BlogCard({ blog, onClick, isSelected }: BlogCardProps) {
    const mainCategory = blog.category[0] || 'General';

    // Calculate "Time Ago" (Mocking it for now or using real date math if simple)
    const timeAgo = (dateStr: string) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays < 1) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        if (diffDays > 30) return '1 month ago'; // simplified
        return `${diffDays} days ago`;
    };

    return (
        <div
            onClick={() => onClick(blog)}
            className={`
                group cursor-pointer p-5 transition-all duration-200 border-b border-border/40 hover:bg-slate-50 dark:hover:bg-slate-900/50
                ${isSelected ? "bg-slate-50 dark:bg-slate-900/50 border-l-4 border-l-[#5D5FEF]" : "border-l-4 border-l-transparent"}
            `}
        >
            <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-wider uppercase text-primary">
                    {getCategoryIcon(mainCategory)}
                    <span>{mainCategory}</span>
                </div>
                <span className="text-[10px] text-muted-foreground font-medium">
                    {timeAgo(blog.date)}
                </span>
            </div>

            <h3 className={`font-bold text-sm leading-tight mb-2 group-hover:text-[#5D5FEF] transition-colors ${isSelected ? 'text-[#5D5FEF]' : 'text-foreground'}`}>
                {blog.title}
            </h3>

            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-3">
                {blog.description}
            </p>

            <div className="flex flex-wrap gap-1">
                {blog.category.slice(1).map(cat => (
                    <Badge key={cat} variant="secondary" className="text-[10px] px-2 py-0.5 h-auto bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200">
                        {cat}
                    </Badge>
                ))}
            </div>
        </div>
    );
}
