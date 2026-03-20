
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, BookMarked } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { NAV_MENU_LINKS } from "@/lib/constants";
import { useUser } from "@/firebase";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useUser();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
        >
          <Menu className="h-6 w-6 text-uacj-gold" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pr-0">
        <SheetHeader className="p-4 pt-6">
          <SheetTitle>
             <Link
              href="/"
              className="mr-6 flex items-center space-x-2 text-uacj-gold"
              onClick={() => setIsOpen(false)}
            >
              <BookMarked className="h-6 w-6" />
              <span className="font-bold">INTELIBIBLIO</span>
            </Link>
          </SheetTitle>
        </SheetHeader>
        <div className="my-4 h-[calc(100vh-8rem)] overflow-y-auto pb-10 pl-6">
          <div className="flex flex-col space-y-3">
            <SheetClose asChild>
              <Link href="/" className="font-semibold">
                Inicio
              </Link>
            </SheetClose>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="services">
                <AccordionTrigger className="text-base font-semibold">
                  Servicios
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col space-y-2">
                    {NAV_MENU_LINKS.services.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="text-muted-foreground"
                        >
                          {item.title}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="resources">
                <AccordionTrigger className="text-base font-semibold">
                  Recursos
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col space-y-2">
                    {NAV_MENU_LINKS.resources.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="text-muted-foreground"
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          {item.title}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="community">
                <AccordionTrigger className="text-base font-semibold">
                  Comunidad
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col space-y-2">
                    {NAV_MENU_LINKS.community.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="text-muted-foreground"
                        >
                          {item.title}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
             <SheetClose asChild>
                <Link
                href="/acerca-de"
                className="font-semibold"
                >
                Sobre Nosotros
                </Link>
            </SheetClose>
            {user ? (
                 <SheetClose asChild>
                    <Link
                    href="/mi-cuenta"
                    className="font-semibold"
                    >
                    Mi Cuenta
                    </Link>
                </SheetClose>
            ) : (
                <SheetClose asChild>
                    <Link
                    href="/iniciar-sesion"
                    className="font-semibold"
                    >
                    Iniciar Sesión
                    </Link>
                </SheetClose>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

    