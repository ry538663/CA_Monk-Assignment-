import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BlogList } from '@/components/BlogList'
import { BlogDetail } from '@/components/BlogDetail'
import { CreateBlogForm } from '@/components/CreateBlogForm'
import { Footer } from '@/components/Footer'
import { ProfileModal } from '@/components/ProfileModal'
import { Button } from '@/components/ui/button'
import { BookOpen, PenSquare } from 'lucide-react'

// Create a client
const queryClient = new QueryClient()

export default function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<string | undefined>(undefined)
  const [isCreating, setIsCreating] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
        {/* Top Navigation */}
        <nav className="border-b bg-card py-4 sticky top-0 z-50">
          <div className="container mx-auto px-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-primary font-bold text-xl uppercase tracking-wider">
              <BookOpen className="h-6 w-6" />
              <span>CA Monk</span>
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground/80">
              <a href="#" className="hover:text-primary transition-colors">Tools</a>
              <a href="#" className="hover:text-primary transition-colors">Practice</a>
              <a href="#" className="hover:text-primary transition-colors">Events</a>
              <a href="#" className="hover:text-primary transition-colors">Job Board</a>
              <a href="#" className="hover:text-primary transition-colors">Points</a>
            </div>

            <Button
              onClick={() => setIsProfileOpen(true)}
              className="rounded-lg px-6 bg-[#5D5FEF] hover:bg-[#4b4ddb] text-white"
            >
              Profile
            </Button>
          </div>
        </nav>

        {/* Hero Section */}
        <header className="py-16 text-center bg-background">
          <div className="container mx-auto px-6">
            <h1 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-foreground">
              CA Monk Blog
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Stay updated with the latest trends in finance, accounting, and career growth
            </p>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 container mx-auto px-6 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-200px)] min-h-[600px]">
            {/* Left Sidebar - Blog List */}
            <aside className="lg:col-span-4 border rounded-2xl bg-card overflow-hidden flex flex-col shadow-sm h-full">
              <div className="p-4 border-b bg-muted/30 flex justify-between items-center sticky top-0 z-10 backdrop-blur-sm">
                <h2 className="font-bold text-sm text-foreground">Latest Articles</h2>
                <Button
                  onClick={() => {
                    setIsCreating(true)
                    setSelectedBlogId(undefined)
                  }}
                  variant={isCreating ? "secondary" : "ghost"}
                  size="sm"
                  className="gap-2 h-8 text-xs"
                >
                  <PenSquare className="h-3.5 w-3.5" />
                  Write
                </Button>
              </div>
              <div className="flex-1 overflow-hidden h-full">
                <BlogList
                  onSelectBlog={(blog) => {
                    setSelectedBlogId(blog.id)
                    setIsCreating(false)
                  }}
                  selectedBlogId={selectedBlogId}
                />
              </div>
            </aside>

            {/* Right Panel - Content */}
            <main className="lg:col-span-8 border rounded-2xl bg-card overflow-hidden shadow-sm relative h-full">
              {isCreating ? (
                <CreateBlogForm
                  onSuccess={() => {
                    setIsCreating(false)
                    // Optionally select the new blog here or just go back to empty state
                  }}
                  onCancel={() => setIsCreating(false)}
                />
              ) : (
                <BlogDetail blogId={selectedBlogId} />
              )}
            </main>
          </div>
        </div>

        <Footer />

        {/* Profile Modal */}
        <ProfileModal
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
        />
      </div>
    </QueryClientProvider>
  )
}
