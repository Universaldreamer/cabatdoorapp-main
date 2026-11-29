"use client"

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Shield, User } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useSession, signOut } from "next-auth/react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { NotificationBell } from "@/components/NotificationBell";
import { useTranslation } from "react-i18next";
import Image from "next/image";

export const Navigation = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  // Use NextAuth session for authentication state
  const isAuthenticated = status === 'authenticated';
  const isAdmin = isAuthenticated && (session?.user as any)?.role === 'admin';

  const handleSignOut = async () => {
    console.log('🚪 Signing out...');

    // Clear all localStorage and sessionStorage
    localStorage.clear();
    sessionStorage.clear();
    console.log('✅ Cleared localStorage and sessionStorage');

    // Sign out from NextAuth (this clears cookies)
    await signOut({ callbackUrl: '/' });
  };

  const navLinks = [
    { to: "/", label: t('nav.home') },
    { to: "/about", label: t('nav.about') },
    { to: "/blog", label: t('nav.blog') },
    { to: "/vehicles", label: t('nav.car') },
    { to: "/contact", label: t('nav.contact') },
  ];

  const isActive = (path: string) => pathname === path;

  // Simple Logo Component to avoid height issues
  const NavigationLogo = () => (
    <Link href="/" className="flex items-center no-underline shrink-0">
      <div className="relative h-32 w-16 md:h-16 md:w-16">
        <Image
          src="/neww.jpeg"
          alt="CabAtDoor"
          fill
          className="object-contain"
          priority
          sizes="(max-width: 768px) 100vw, 150px"
        />
      </div>
    </Link>
  );

  // Icon-only logo for mobile
  const NavigationIcon = () => (
    <Link href="/" className="flex items-center no-underline shrink-0">
      <div className="relative h-16 w-16 md:h-10 md:w-10">
        <Image
          src="/neww.jpeg"
          alt="CabAtDoor"
          fill
          className="object-contain"
          priority
          sizes="64px"
        />
      </div>
    </Link>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Mobile Menu Button - Moved to Left */}
          <div className="flex items-center md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="h-9 w-9 mr-2"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          {/* Logo - Fixed height container */}
          <div className="flex items-center justify-start flex-1 md:flex-none">
            {/* Mobile: Show only icon */}
            <div className="md:hidden">
              <NavigationIcon />
            </div>

            {/* Desktop: Show full logo */}
            <div className="hidden md:block">
              <NavigationLogo />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                href={link.to}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary ${isActive(link.to)
                  ? "text-primary bg-primary/10"
                  : "text-foreground/80 hover:text-primary"
                  }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Dashboard Link for Authenticated Users */}
            {isAuthenticated && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/dashboard")}
                className="flex items-center space-x-2 ml-2"
              >
                <User className="h-4 w-4" />
                <span>Dashboard</span>
              </Button>
            )}

            {/* Admin Panel */}
            {isAdmin && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/admin")}
                className="flex items-center space-x-2 ml-2"
              >
                <Shield className="h-4 w-4" />
                <span>{t('nav.admin')}</span>
              </Button>
            )}

            {/* Notification Bell */}
            {isAuthenticated && (
              <div className="ml-2">
                <NotificationBell />
              </div>
            )}

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <Button variant="outline" size="sm" onClick={handleSignOut} className="ml-2">
                {t('nav.signOut')}
              </Button>
            ) : (
              <Button
                variant="default"
                size="sm"
                onClick={() => {
                  console.log('🔐 Sign In button clicked, redirecting to /auth');
                  router.push("/auth");
                }}
                className="ml-2"
              >
                {t('nav.signIn')}
              </Button>
            )}

            {/* Theme and Language Switchers */}
            <div className="flex items-center space-x-1 ml-2">
              <ThemeSwitcher />
              <LanguageSwitcher />
            </div>
          </div>

          {/* Mobile Right Icons */}
          <div className="flex items-center space-x-1 md:hidden">
            {isAuthenticated && <NotificationBell />}
            <ThemeSwitcher />
            <LanguageSwitcher />
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border animate-in slide-in-from-top duration-200">
            <div className="pt-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  href={link.to}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${isActive(link.to)
                    ? "text-primary bg-primary/10 border-l-2 border-primary"
                    : "text-foreground/80 hover:text-primary hover:bg-accent"
                    }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {/* Dashboard Link Mobile */}
              {isAuthenticated && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start mt-2"
                  onClick={() => {
                    setIsOpen(false);
                    setTimeout(() => router.push("/dashboard"), 150);
                  }}
                >
                  <User className="mr-2 h-4 w-4" />
                  Dashboard
                </Button>
              )}

              {/* Admin Panel Mobile */}
              {isAdmin && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start mt-2"
                  onClick={() => {
                    setIsOpen(false);
                    setTimeout(() => router.push("/admin"), 150);
                  }}
                >
                  <Shield className="mr-2 h-4 w-4" />
                  {t('nav.admin')}
                </Button>
              )}

              {/* Auth Buttons Mobile */}
              <div className="pt-2 border-t border-border">
                {isAuthenticated ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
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
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      console.log('🔐 Mobile Sign In button clicked, redirecting to /auth');
                      router.push("/auth");
                      setIsOpen(false);
                    }}
                  >
                    {t('nav.signIn')}
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};