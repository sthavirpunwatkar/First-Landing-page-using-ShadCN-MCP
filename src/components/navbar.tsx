"use client"

import Link from "next/link"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export function Navbar() {
  const links = [
    { href: "#features", label: "Features" },
    { href: "#pricing", label: "Pricing" },
    { href: "#templates", label: "Templates" },
    { href: "#customers", label: "Customers" },
    { href: "#docs", label: "Docs" },
  ]

  return (
    <header className="w-full">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 h-16 items-center gap-4">
          {/* Left: Logo */}
          <div className="flex items-center">
            <Link href="/" className="font-bold text-xl">
              <span className="text-primary">Stats</span>AI
            </Link>
          </div>

          {/* Center: Primary Nav (desktop) */}
          <div className="hidden md:flex items-center justify-center">
            <NavigationMenu viewport={false}>
              <NavigationMenuList>
                {links.map((link) => (
                  <NavigationMenuItem key={link.href}>
                    <NavigationMenuLink href={link.href} className="px-3 py-2">
                      {link.label}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right: CTAs (desktop) */}
          <div className="hidden md:flex items-center justify-end gap-2">
            <Button variant="outline" asChild>
              <Link href="#login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="#join">Join up</Link>
            </Button>
          </div>

          {/* Right: Mobile menu trigger */}
          <div className="flex md:hidden items-center justify-end">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Open menu">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0">
                <div className="p-4 border-b">
                  <Link href="/" className="font-bold text-lg" aria-label="StatsAI home">
                    <span className="text-primary">Stats</span>AI
                  </Link>
                </div>
                <nav className="flex flex-col gap-1 p-2">
                  {links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="p-4 mt-auto flex gap-2 border-t">
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="#login">Login</Link>
                  </Button>
                  <Button className="w-full" asChild>
                    <Link href="#join">Join up</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
} 