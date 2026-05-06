// Created: 2026-05-06 10:28:23
import Link from "next/link";
import { MapPin, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { createClient } from "@/utils/supabase/server";
import UserMenu from "@/components/auth/UserMenu";

export default async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <MapPin className="h-6 w-6 text-blue-600" />
          <span className="text-xl font-bold">K-NOMAD HUB</span>
        </Link>

        {/* Desktop: Auth + Theme */}
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <UserMenu user={user} />
          ) : (
            <Button asChild variant="outline">
              <Link href="/login" className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span>로그인</span>
              </Link>
            </Button>
          )}
          <ThemeToggle />
        </div>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="flex flex-col space-y-4 mt-8">
              {user ? (
                <UserMenu user={user} />
              ) : (
                <Button asChild variant="outline" className="w-full">
                  <Link href="/login" className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>로그인</span>
                  </Link>
                </Button>
              )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
