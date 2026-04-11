'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const marketingLinks = [
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Partners', href: '/partners' },
  { label: 'How to Engage', href: '/engage' },
  { label: 'Overview', href: '/overview' },
];

const workLinks = [
  { label: 'Dashboard', href: '/work' },
  { label: 'Projects', href: '/work/projects' },
  { label: 'Team', href: '/work/team' },
  { label: 'Retro', href: '/work/retro' },
  { label: 'Knowledge', href: '/work/knowledge' },
];

const metaLinks = [
  { label: 'Tutorials', href: '/meta/tutorials' },
  { label: 'How-to', href: '/meta/how-to' },
  { label: 'Reference', href: '/meta/reference' },
  { label: 'Explanation', href: '/meta/explanation' },
  { label: 'Decisions', href: '/meta/decisions' },
];

interface NavProps {
  teamName: string;
  onToggleTheme: () => void;
  isDark: boolean;
}

export default function Nav({ teamName, onToggleTheme, isDark }: NavProps) {
  const pathname = usePathname();

  const isWork = pathname.startsWith('/work');
  const isMeta = pathname.startsWith('/meta');
  const links = isMeta ? metaLinks : isWork ? workLinks : marketingLinks;

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: 56,
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        background: 'var(--color-bg)',
        borderBottom: '1px solid var(--color-border)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Logo / Home */}
      <Link
        href="/"
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: 'var(--color-text)',
          textDecoration: 'none',
          letterSpacing: '-0.02em',
          marginRight: 32,
          flexShrink: 0,
        }}
      >
        {teamName}
      </Link>

      {/* Nav links */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }}>
        {links.map((link) => {
          const isActive = pathname === link.href ||
            (link.href !== '/work' && pathname.startsWith(link.href));

          return (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontSize: 13,
                fontWeight: isActive ? 500 : 400,
                color: isActive ? 'var(--color-text)' : 'var(--color-muted)',
                textDecoration: 'none',
                padding: '6px 12px',
                borderRadius: 6,
                background: isActive ? 'var(--color-surface-high)' : 'transparent',
                transition: 'color 0.15s ease, background 0.15s ease',
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Theme toggle */}
      <button
        onClick={onToggleTheme}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 32,
          height: 32,
          borderRadius: 6,
          border: '1px solid var(--color-border)',
          background: 'transparent',
          color: 'var(--color-muted)',
          cursor: 'pointer',
          fontSize: 16,
          transition: 'background 0.15s ease, color 0.15s ease',
          flexShrink: 0,
        }}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {isDark ? '☀' : '☾'}
      </button>
    </header>
  );
}
