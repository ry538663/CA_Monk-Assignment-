import { X, Mail, MapPin, Briefcase, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-md mx-4 animate-in zoom-in-95 duration-200">
                <Card className="border-none shadow-2xl overflow-hidden">
                    <div className="h-32 bg-gradient-to-r from-[#5D5FEF] to-[#8B5CF6] relative">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={onClose}
                            className="absolute right-4 top-4 text-white hover:bg-white/20 hover:text-white rounded-full"
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </div>

                    <CardHeader className="relative pt-0 pb-2">
                        <div className="h-24 w-24 rounded-full border-4 border-background bg-slate-100 overflow-hidden -mt-12 mb-3">
                            <img
                                src="https://ui-avatars.com/api/?name=Arjun+Mehta&background=random&size=200"
                                alt="Profile"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="text-2xl font-bold">Arjun Mehta</CardTitle>
                                <p className="text-muted-foreground font-medium">Senior Financial Analyst</p>
                            </div>
                            <Badge className="bg-[#5D5FEF] hover:bg-[#4b4ddb] px-3 py-1">Pro Member</Badge>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-6">
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Mail className="h-4 w-4" />
                                <span>arjun.mehta@camonk.com</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Briefcase className="h-4 w-4" />
                                <span>CA Monk Inc.</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>Mumbai, India</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>Joined January 2024</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 py-4 border-y border-border/50">
                            <div className="text-center">
                                <p className="text-2xl font-bold text-foreground">12</p>
                                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Articles</p>
                            </div>
                            <div className="text-center border-l border-border/50">
                                <p className="text-2xl font-bold text-foreground">2.4k</p>
                                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Followers</p>
                            </div>
                            <div className="text-center border-l border-border/50">
                                <p className="text-2xl font-bold text-foreground">850</p>
                                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Following</p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button className="flex-1 bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900">Edit Profile</Button>
                            <Button variant="outline" className="flex-1">Settings</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Click outside to close */}
            <div className="absolute inset-0 -z-10" onClick={onClose} />
        </div>
    );
}
