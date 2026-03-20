
"use client";

import Link from "next/link";
import { BookMarked, User, LogOut, LayoutGrid } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";
import { useUser, useAuth } from "@/firebase";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getAuth, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";

function UserNav() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  if (isUserLoading) {
    return <div className="h-9 w-9 rounded-full bg-muted" />;
  }

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push("/");
  };

  if (!user) {
    return (
      <Button asChild className={cn(navigationMenuTriggerStyle(), "hidden bg-uacj-blue text-uacj-gold md:flex")}>
        <Link href="/iniciar-sesion">Iniciar Sesión</Link>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="icon"
          className={cn(navigationMenuTriggerStyle(), "h-10 w-10 bg-uacj-blue text-uacj-gold")}
        >
          <User className="h-5 w-5" />
          <span className="sr-only">Mi Perfil</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          <p>Hola,</p>
          <p className="font-medium">{user.displayName || user.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/mi-cuenta">
            <LayoutGrid className="mr-2" />
            <span>Mi Cuenta</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2" />
          <span>Cerrar Sesión</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Header() {
  return (
    <div className="sticky top-0 z-50 w-full">
      <header className="bg-uacj-blue text-white">
        <div className="container mx-auto flex h-14 max-w-screen-2xl items-center px-4 md:px-6">
          <MobileNav />
          <Link href="/" className="mr-6 flex items-center space-x-2 text-uacj-gold">
            <BookMarked className="h-6 w-6" />
            <span className="hidden font-headline text-lg font-bold md:inline-block">INTELIBIBLIO</span>
          </Link>
          <div className="hidden flex-1 md:flex">
            <MainNav />
          </div>
          <div className="flex flex-1 items-center justify-end space-x-1 md:flex-none">
            <ThemeToggle />
            <UserNav />
          </div>
        </div>
      </header>
      <div className="bg-uacj-gold h-1 w-full" />
    </div>
  );
}

    