'use client';

import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { PROJECTS, CATEGORIES } from '../lib/data';
import styles from './ProjectsSection.module.css';

export default function ProjectsSection() {
    const [activeCategory, setActiveCategory] = useState('All Projects');

    const filteredProjects =
        activeCategory === 'All Projects'
            ? PROJECTS
            : PROJECTS.filter((p) => p.category === activeCategory);

    return (
        <section id="projects" className={styles.section}>
            <div className={styles.inner}>
                <header className={styles.header}>
                    <h1 className={styles.title}>Featured Projects</h1>
                    <div className={styles.filters} role="tablist" aria-label="Filter projects by category">
                        {CATEGORIES.map((cat) => {
                            const active = activeCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    className={`${styles.filterBtn} ${active ? styles.filterActive : ''}`}
                                    onClick={() => setActiveCategory(cat)}
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>
                </header>

                <div className={styles.grid}>
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.title} {...project} />
                    ))}
                </div>
            </div>
        </section>
    );
}
