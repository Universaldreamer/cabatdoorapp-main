"use client"

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Shield, User } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useSession, signOut } from "next-auth/react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { NotificationBell } from "@/components/NotificationBell";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import { mobileMenuSlide, mobileMenuItem } from "@/lib/animations";
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer";

export const EnhancedNavigation = () => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { data: session, status } = useSession();
    const router = useRouter();
    const pathname = usePathname();

    // Use NextAuth session for authentication state
    const isAuthenticated = status === 'authenticated';
    const isAdmin = isAuthenticated && (session?.user as any)?.role === 'admin';

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSignOut = async () => {
        console.log('🚪 Signing out...');
        localStorage.clear();
        sessionStorage.clear();
        
        // Use a deliberate delay and force reload if necessary
        await signOut({ 
            callbackUrl: '/',
            redirect: true 
        });
    };

    const navLinks = [
        { to: "/", label: t('nav.home') },
        { to: "/about", label: t('nav.about') },
        { to: "/blog", label: t('nav.blog') },
        { to: "/vehicles", label: t('nav.car') },
        { to: "/contact", label: t('nav.contact') },
    ];

    const isActive = (path: string) => pathname === path;

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? "glass shadow-lg"
                    : "bg-background/95 backdrop-blur-sm"
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto px-4">
                <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? "h-14" : "h-16"
                    }`}>
                    {/* Logo */}
                    <Link href="/" className="flex items-center no-underline shrink-0">
                        <motion.div
                            className={`relative transition-all duration-300 ${isScrolled ? "h-10 w-10" : "h-12 w-12"
                                }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Image
                                src="/neww.jpeg"
                                alt="CabAtDoor"
                                fill
                                className="object-contain"
                                priority
                            />
                        </motion.div>
                        <motion.span
                            className="ml-2 text-xl font-bold text-gradient hidden sm:inline"
                            whileHover={{ scale: 1.05 }}
                        >
                            CabAtDoor
                        </motion.span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
                        {navLinks.map((link) => (
                            <Link key={link.to} href={link.to}>
                                <motion.div
                                    className={`relative px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive(link.to)
                                            ? "text-primary"
                                            : "text-foreground/80 hover:text-primary"
                                        }`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    {link.label}
                                    {isActive(link.to) && (
                                        <motion.div
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                                            layoutId="activeNav"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </motion.div>
                            </Link>
                        ))}

                        {/* Dashboard Link for Authenticated Users */}
                        {isAuthenticated && (
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.push("/dashboard")}
                                    className="flex items-center space-x-2 ml-2"
                                >
                                    <User className="h-4 w-4" />
                                    <span>Dashboard</span>
                                </Button>
                            </motion.div>
                        )}

                        {/* Admin Panel */}
                        {isAdmin && (
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.push("/admin")}
                                    className="flex items-center space-x-2 ml-2"
                                >
                                    <Shield className="h-4 w-4" />
                                    <span>{t('nav.admin')}</span>
                                </Button>
                            </motion.div>
                        )}

                        {/* Notification Bell */}
                        {isAuthenticated && (
                            <div className="ml-2">
                                <NotificationBell />
                            </div>
                        )}

                        {/* Auth Buttons */}
                        {isAuthenticated ? (
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button variant="outline" size="sm" onClick={handleSignOut} className="ml-2">
                                    {t('nav.signOut')}
                                </Button>
                            </motion.div>
                        ) : (
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="default"
                                    size="sm"
                                    onClick={() => {
                                        console.log('🔐 Sign In button clicked, redirecting to /auth');
                                        router.push("/auth");
                                    }}
                                    className="ml-2 btn-ripple"
                                >
                                    {t('nav.signIn')}
                                </Button>
                            </motion.div>
                        )}

                        {/* Theme and Language Switchers */}
                        <div className="flex items-center space-x-1 ml-2">
                            <ThemeSwitcher />
                            <LanguageSwitcher />
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center space-x-1 md:hidden">
                        {isAuthenticated && <NotificationBell />}
                        <ThemeSwitcher />
                        <LanguageSwitcher />
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsOpen(!isOpen)}
                            className="h-9 w-9"
                        >
                            <AnimatePresence mode="wait">
                                {isOpen ? (
                                    <motion.div
                                        key="close"
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <X className="h-5 w-5" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="menu"
                                        initial={{ rotate: 90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <Menu className="h-5 w-5" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </Button>
                    </div>
                </div>

                {/* Mobile Navigation - Shadcn Drawer */}
                <div className="md:hidden">
                    <Drawer open={isOpen} onOpenChange={setIsOpen}>
                        <DrawerContent className="px-4 pb-8 max-h-[85vh]">
                            <DrawerHeader className="border-b mb-4 pt-2">
                                <DrawerTitle className="text-left flex items-center gap-2">
                                    <div className="w-8 h-8 relative">
                                        <Image src="/neww.jpeg" alt="Logo" fill className="object-contain" />
                                    </div>
                                    CabAtDoor Menu
                                </DrawerTitle>
                            </DrawerHeader>
                            
                            <div className="space-y-3 px-2 overflow-y-auto">
                                {navLinks.map((link, index) => (
                                    <Link
                                        key={link.to}
                                        href={link.to}
                                        className={`flex items-center w-full px-4 py-3 rounded-2xl text-lg font-bold transition-all ${
                                            isActive(link.to)
                                                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                                : "bg-muted/50 text-foreground/80 hover:bg-primary/5 hover:text-primary"
                                        }`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                ))}

                                {/* Authenticated Specific Links Mobile */}
                                {isAuthenticated && (
                                    <>
                                        <Button
                                            variant="outline"
                                            size="lg"
                                            className="w-full justify-start h-14 rounded-2xl border-2 font-bold text-lg px-6"
                                            onClick={() => {
                                                router.push("/dashboard");
                                                setIsOpen(false);
                                            }}
                                        >
                                            <User className="mr-3 h-5 w-5" />
                                            Dashboard
                                        </Button>

                                        {isAdmin && (
                                            <Button
                                                variant="outline"
                                                size="lg"
                                                className="w-full justify-start h-14 rounded-2xl border-2 font-bold text-lg px-6"
                                                onClick={() => {
                                                    router.push("/admin");
                                                    setIsOpen(false);
                                                }}
                                            >
                                                <Shield className="mr-3 h-5 w-5" />
                                                {t('nav.admin')}
                                            </Button>
                                        )}
                                    </>
                                )}

                                {/* Theme & Language in Drawer for visibility */}
                                <div className="grid grid-cols-2 gap-4 py-4">
                                    <div className="space-y-2">
                                        <p className="text-[0.625rem] font-black uppercase tracking-widest opacity-50 px-2">Appearance</p>
                                        <div className="bg-muted/50 rounded-2xl p-1 flex justify-center">
                                            <ThemeSwitcher />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-[0.625rem] font-black uppercase tracking-widest opacity-50 px-2">Language</p>
                                        <div className="bg-muted/50 rounded-2xl p-1 flex justify-center">
                                            <LanguageSwitcher />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-4 border-t px-2">
                                {isAuthenticated ? (
                                    <Button
                                        variant="destructive"
                                        size="lg"
                                        className="w-full h-14 rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-destructive/20"
                                        onClick={() => {
                                            handleSignOut();
                                            setIsOpen(false);
                                        }}
                                    >
                                        {t('nav.signOut')}
                                    </Button>
                                ) : (
                                    <Button
                                        variant="default"
                                        size="lg"
                                        className="w-full h-14 rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-primary/20 btn-ripple"
                                        onClick={() => {
                                            router.push("/auth");
                                            setIsOpen(false);
                                        }}
                                    >
                                        {t('nav.signIn')}
                                    </Button>
                                )}
                            </div>
                        </DrawerContent>
                    </Drawer>
                </div>
            </div>
        </motion.nav>
    );
};
