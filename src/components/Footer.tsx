import { BookOpen } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-[#0F1115] text-white pt-16 pb-8 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-wider mb-6">
                            <BookOpen className="h-6 w-6" />
                            <span>CA MONK</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Empowering the next generation of financial leaders with tools, community, and knowledge.
                        </p>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h3 className="font-bold text-sm tracking-widest uppercase mb-6 text-gray-400">Resources</h3>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><a href="#" className="hover:text-[#5D5FEF] transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-[#5D5FEF] transition-colors">Webinars</a></li>
                            <li><a href="#" className="hover:text-[#5D5FEF] transition-colors">Case Studies</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-sm tracking-widest uppercase mb-6 text-gray-400">Platform</h3>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><a href="#" className="hover:text-[#5D5FEF] transition-colors">Job Board</a></li>
                            <li><a href="#" className="hover:text-[#5D5FEF] transition-colors">Practice Tests</a></li>
                            <li><a href="#" className="hover:text-[#5D5FEF] transition-colors">Mentorship</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-sm tracking-widest uppercase mb-6 text-gray-400">Connect</h3>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><a href="#" className="hover:text-[#5D5FEF] transition-colors">LinkedIn</a></li>
                            <li><a href="#" className="hover:text-[#5D5FEF] transition-colors">Twitter</a></li>
                            <li><a href="#" className="hover:text-[#5D5FEF] transition-colors">Instagram</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>&copy; 2024 CA Monk. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
