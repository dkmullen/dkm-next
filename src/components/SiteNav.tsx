'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useSyncExternalStore } from 'react';

type Theme = 'dark' | 'light';
const THEME_COOKIE = 'dkm-theme';
const THEME_EVENT = 'dkm-theme-change';

function readTheme(): Theme {
  return document.documentElement.classList.contains('light') ? 'light' : 'dark';
}

function subscribeToTheme(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

/** Theme as the browser currently shows it. The server always renders "dark". */
function useTheme(): Theme {
  return useSyncExternalStore(subscribeToTheme, readTheme, () => 'dark');
}

function setTheme(theme: Theme) {
  document.documentElement.classList.remove('dark', 'light');
  document.documentElement.classList.add(theme);
  document.cookie = `${THEME_COOKIE}=${theme}; path=/; max-age=31536000; samesite=lax`;
  window.dispatchEvent(new Event(THEME_EVENT));
}

export default function SiteNav() {
  const pathname = usePathname();
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  const isActive = (...prefixes: string[]) =>
    prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  const itemClass = (...prefixes: string[]) => `menu-item${isActive(...prefixes) ? ' active' : ''}`;

  return (
    <div className="navbar-wrapper">
      <div className="navbar">
        <div className="logo">
          <Link href="/">dkmullen.com</Link>
        </div>
        <nav
          className={`menu${open ? " show" : ""}`}
          id="menu"
          aria-label="Main"
          onClick={() => setOpen(false)}
        >
          <Link
            href="/favorite-things"
            className={itemClass(
              "/favorite-things",
              "/books",
              "/other-favorites",
            )}
          >
            Favorite Things
          </Link>
          {/* <Link href="/contact" className={itemClass("/contact")}>
            Contact Me
          </Link> */}
          <Link href="/travel/nz-trip" className={itemClass("/travel/nz-trip")}>
            New Zealand Notes
          </Link>
          <Link href="/rss.xml" aria-label="RSS feed" className="menu-item">
            <Image
              src="/assets/images/icons/rss_feed_36dp.svg"
              width={24}
              height={24}
              alt="rss icon"
              unoptimized
            />
          </Link>
          <button
            type="button"
            className="menu-item theme-link"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle light and dark theme"
          >
            <Image
              src={
                theme === "dark"
                  ? "/assets/images/icons/weather-sunny.svg"
                  : "/assets/images/icons/weather-night.svg"
              }
              width={24}
              height={24}
              alt=""
              unoptimized
            />
          </button>
        </nav>
        <div className="menu-icon-wrapper">
          <button
            type="button"
            className="menu-icon-button"
            aria-controls="menu"
            aria-expanded={open}
            aria-label="Open menu"
            onClick={() => setOpen((o) => !o)}
          >
            <Image
              className="menu-icon"
              src="/assets/images/icons/menu-white-36dp.svg"
              width={36}
              height={36}
              alt=""
              unoptimized
            />
          </button>
        </div>
      </div>
    </div>
  );
}
