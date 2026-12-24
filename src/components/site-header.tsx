"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logout } from "@/app/actions";
import { navigation } from "@/data/site";
import { CloseIcon, MenuIcon } from "./icons";
import { Logo } from "./logo";
import { buttonClass, Container } from "./ui";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function LogoutButton({ className = "" }: { className?: string }) {
  return (
    <form action={logout}>
      <button type="submit" className={buttonClass("secondary", className)}>
        Log out
      </button>
    </form>
  );
}

export function SiteHeader({ userName }: { userName: string | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu after navigating.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (href: string) =>
    `rounded-sm text-small font-medium transition-colors ${
      isActive(pathname, href) ? "text-accent-700" : "text-ink-700 hover:text-ink-900"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={linkClass(item.href)}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          {userName ? (
            <>
              <span className="max-w-40 truncate text-small text-ink-600">{userName}</span>
              <LogoutButton className="py-2" />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={linkClass("/login")}
                aria-current={isActive(pathname, "/login") ? "page" : undefined}
              >
                Log in
              </Link>
              <Link href="/signup" className={buttonClass("primary", "py-2")}>
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-800 hover:bg-ink-50 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </Container>

      <div id="mobile-menu" hidden={!open} className="border-t border-ink-100 bg-white md:hidden">
        <Container className="py-4">
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-md px-2 py-3 text-body font-medium ${
                      isActive(pathname, item.href) ? "bg-accent-50 text-accent-800" : "text-ink-800 hover:bg-ink-50"
                    }`}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-3">
            {userName ? (
              <LogoutButton className="w-full" />
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link href="/login" className={buttonClass("secondary")}>
                  Log in
                </Link>
                <Link href="/signup" className={buttonClass("primary")}>
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </Container>
      </div>
    </header>
  );
}
