"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { NavigationMenu } from "@/components/ui/navigation-menu";
import { NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu";
import { Sparkles } from "lucide-react";

export default function Header() {
  const { data: sessionData } = authClient.useSession();
  const router = useRouter();
  const user = sessionData?.user;

  async function handleSignOut() {
    try {
      await authClient.signOut();
      router.push("/login");
    } catch (e) {}
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/50 backdrop-blur">
      <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold">
            <Sparkles className="h-5 w-5 text-primary" />
            Eventfy
          </Link>
        </div>

        <nav className="hidden md:flex md:items-center md:gap-4">
          {/* <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink href="/">Home</NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="/signup">Sign up</NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu> */}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <Link href="/dashboard" className="flex items-center gap-2">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={user.image || "/placeholder.svg"} alt={user.name || "User"} />
                  <AvatarFallback className="rounded-lg">UN</AvatarFallback>
                </Avatar>
                <span className="hidden text-sm md:inline">{user.name}</span>
              </Link>
              <Button size="sm" variant="outline" onClick={() => handleSignOut()}>
                Sign out
              </Button>
            </div>
          ) : (
            <Button asChild variant="ghost">
              <Link href="/login">Log in</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
