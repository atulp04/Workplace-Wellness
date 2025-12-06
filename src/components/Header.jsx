
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { 
  Heart, Brain, Users, TrendingUp, Target, BarChart3, Settings, Bell,
  Menu, X, LogOut, User as UserIcon, Award, MessageSquarePlus
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";


const navigationItems = [
    { path: '/', label: 'Dashboard', icon: BarChart3 },
    { path: '/interventions', label: 'Interventions', icon: Brain },
    { path: '/assessments', label: 'Assessments', icon: Target },
    { path: '/progress', label: 'Progress', icon: TrendingUp },
    { path: '/community', label: 'Community', icon: Users },
];

const NotificationsDropdown = () => {
    const { toast } = useToast();
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">Notifications</p>
                        <p className="text-xs leading-none text-muted-foreground">You have 2 unread messages.</p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem className="flex items-start gap-3" onClick={() => toast({ title: "Navigating to your new badge..." })}>
                        <Award className="w-5 h-5 mt-1 text-yellow-500" />
                        <div>
                            <p className="font-semibold">New Badge Earned!</p>
                            <p className="text-xs text-muted-foreground">You unlocked the "Mindful Warrior" badge. Keep it up!</p>
                        </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex items-start gap-3" onClick={() => toast({ title: "Opening community thread..." })}>
                        <MessageSquarePlus className="w-5 h-5 mt-1 text-blue-500" />
                        <div>
                            <p className="font-semibold">New Community Post</p>
                            <p className="text-xs text-muted-foreground">A new thread was started in "Work-Life Balance".</p>
                        </div>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const UserNav = () => {
    const { user, signOut } = useAuth();
    const { toast } = useToast();
    const userFullName = user?.user_metadata?.full_name || 'New User';
    const userEmail = user?.email;
    const userInitials = userFullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

    const handleFeatureClick = () => {
         toast({
          title: "🚧 Feature Coming Soon!",
          description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
          duration: 3000,
        });
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${userFullName}`} alt={userFullName} />
                        <AvatarFallback>{userInitials}</AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{userFullName}</p>
                        <p className="text-xs leading-none text-muted-foreground">{userEmail}</p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem onClick={handleFeatureClick}>
                        <UserIcon className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleFeatureClick}>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    return (
        <header className="glass-effect sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold gradient-text">Well-being Navigator</h1>
                </div>
              </div>

              <nav className="hidden md:flex space-x-1">
                {navigationItems.map((item) => (
                  <Button
                    key={item.path}
                    asChild
                    variant={location.pathname === item.path ? "default" : "ghost"}
                    className={`flex items-center space-x-2 ${
                      location.pathname === item.path 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg' 
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    <NavLink to={item.path}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </NavLink>
                  </Button>
                ))}
              </nav>

              <div className="flex items-center space-x-2">
                <NotificationsDropdown />
                <UserNav />
                
                <div className="md:hidden">
                    <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                    {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </Button>
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden border-t border-white/20"
              >
                <div className="px-4 py-2 space-y-1">
                  {navigationItems.map((item) => (
                    <Button
                      key={item.path}
                      asChild
                      variant={location.pathname === item.path ? "default" : "ghost"}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`w-full justify-start ${
                        location.pathname === item.path 
                          ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                          : 'text-slate-700'
                      }`}
                    >
                      <NavLink to={item.path} className="flex items-center">
                        <item.icon className="w-4 h-4 mr-2" />
                        {item.label}
                      </NavLink>
                    </Button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
    );
}

export default Header;
