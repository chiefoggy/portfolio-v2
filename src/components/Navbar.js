'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiUser, FiGrid, FiBookOpen } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import styles from './Navbar.module.css';

const navLinks = [
    { name: 'Home', href: '/', key: 'home', Icon: FiHome, restTilt: -1.4 },
    { name: 'About', href: '/about', key: 'about', Icon: FiUser, restTilt: 1.1 },
    { name: 'Projects', href: '/projects', key: 'projects', Icon: FiGrid, restTilt: -1.0 },
    { name: 'Blog', href: '/blog', key: 'blog', Icon: FiBookOpen, restTilt: 1.3 },
];

export default function Navbar() {
    const pathname = usePathname();
    const [hoveredIdx, setHoveredIdx] = useState(-1);
    const [cursorOffsetX, setCursorOffsetX] = useState(0);

    const isRouteActive = (href) => {
        if (href === '/') return pathname === '/';
        if (href === '/blog') return pathname.startsWith('/blog') || pathname.startsWith('/posts');
        return pathname.startsWith(href);
    };

    const getBlockTransform = (idx, active) => {
        if (hoveredIdx === -1) {
            const rot = active ? navLinks[idx].restTilt : 0;
            const y = active ? -2 : 0;
            return `translateY(${y}px) rotate(${rot}deg) scale(1)`;
        }
        const dist = Math.abs(idx - hoveredIdx);
        if (dist === 0) {
            const tilt = Math.max(-5, Math.min(5, cursorOffsetX * 5));
            return `translateY(-6px) rotate(${tilt.toFixed(2)}deg) scale(1.06)`;
        }
        if (dist === 1) {
            const lean = idx < hoveredIdx ? -2.2 : 2.2;
            return `translateY(-2.5px) rotate(${lean}deg) scale(1.02)`;
        }
        return 'translateY(0px) rotate(0deg) scale(0.99)';
    };

    return (
        <header className={styles.navShell}>
            <div className={styles.navBar}>
                <div className={styles.spacer} aria-hidden="true" />
                <nav
                    className={styles.toyDock}
                    aria-label="Primary navigation"
                    onMouseLeave={() => setHoveredIdx(-1)}
                >
                    {navLinks.map((link, idx) => {
                        const active = isRouteActive(link.href);
                        const Icon = link.Icon;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={active ? 'page' : undefined}
                                className={`${styles.toyBlock} ${styles[`block_${link.key}`]} ${active ? styles.active : ''}`}
                                style={{ transform: getBlockTransform(idx, active) }}
                                onMouseMove={(e) => {
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    const offset = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                                    setHoveredIdx(idx);
                                    setCursorOffsetX(offset);
                                }}
                                onMouseEnter={() => setHoveredIdx(idx)}
                            >
                                <span className={styles.blockIcon} aria-hidden="true">
                                    <Icon size={15} />
                                </span>
                                <span className={styles.blockLabel}>{link.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className={styles.toggleWrap}>
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
