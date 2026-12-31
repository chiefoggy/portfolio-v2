'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { FiChevronDown } from 'react-icons/fi';
import styles from './ExperienceSection.module.css';

const TIMELINE_DATA = [
    {
        id: 'aether',
        type: 'Work',
        badgeColor: 'projects',
        initials: 'AE',
        role: 'Software Developer Intern',
        company: 'AETHER',
        logo: '/assets/aether-logo.png',
        date: 'Dec 2025 - Mar 2026',
        description: `• Lead developer of the current site (https://aether.sutd.edu.sg) with modern web technologies, driving the development and enhancement of the site using modern web technologies to improve functionality and user experience.

• Designed and implemented AI evaluation pipelines for an experimental Air Traffic Controller (ATC) training system, leveraging the DSPy framework to benchmark model performance on route compliance, safety adherence, and operational accuracy.`,
        achievements: [],
        gallery: []
    },
    {
        id: 'quik',
        type: 'Work',
        badgeColor: 'home',
        initials: 'PQ',
        role: 'Co-Founder',
        company: 'Project Quik',
        logo: '/assets/quik-logo.png',
        date: '2023 - Present',
        description: `• Create and manage marketing content, including Instagram posts and investor/client pitch decks, to support brand growth and engagement.

• Oversee day-to-day administrative operations, ensuring smooth internal workflows and efficient task execution.

• Collaborate directly with the CEO and software engineering team to identify challenges and implement solutions across business and product functions.

• Participated in the National Youth Council (NYC)'s Youth Action Challenge (YAC) Season 6 (2024-2025), where we learnt more about honing our business idea and product, and also had meetings with mentors to further enhance our product fit and marketing. Ended off with a 5-minute group pitch to a panel of judges about our product - Sphere Kit.

Visit https://projectquik.co to learn more about us!`,
        achievements: ['NYC Youth Action Challenge (Season 6)'],
        gallery: ['/assets/yac-group-pic.jpg']
    },
    {
        id: 'acjc',
        type: 'Education',
        badgeColor: 'about',
        initials: 'AC',
        role: 'Junior College',
        company: 'Anglo-Chinese Junior College',
        logo: '/assets/acjc-logo.png',
        date: '2024 - 2025',
        description: `Pursued Physics, Mathematics, Computing, and Economics at the H2 level and General Paper at the H1 level.

As a STEM Council Member, I spearheaded the automation of certificate generation using Google Apps Script, significantly reducing manual effort and minimizing errors.

As an awardee of the A*STAR Science Award (JC), I had the opportunity to work on implementing algorithms from the research paper "Optimizing Shot Assignment in Variational Quantum Eigensolver Measurement". My main responsibility was translating theoretical concepts into code, ensuring the implementation was accurate and efficient. I also validated my findings by comparing them with the original results from the researchers.

Key Achievements:
• A*STAR Science Award (JC)
• CCC-CDC Education Merit Award (2024, 2025) - Top 25% in School Level`,
        gallery: ['/assets/acjc-astar-poster.jpg']
    },
    {
        id: 'sst',
        type: 'Education',
        badgeColor: 'blog',
        initials: 'ST',
        role: 'Secondary School',
        company: 'School of Science and Technology',
        logo: '/assets/sst-logo.png',
        date: '2020 - 2023',
        description: `Specialised in Computing as an Applied Subject. Active member of Robotics @ APEX and SST Inc.

As Chief Marketing Officer (CMO) of SST Inc. (2021-2022), I curated Inc's digital presence and managed content strategy.

Awards:
• Top GCE O-Level Performer (Raw L1R5 ≤ 9)
• SST CCA Outstanding Performance Award (Team) - Robotics @ APEX (First Lego League)`,
        gallery: ['/assets/fll-2021-grp.jpg']
    }
];

function formatText(text) {
    if (typeof text !== 'string') return text;
    const urlRegex = /(https?:\/\/[^\s)]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, i) => {
        if (part.match(urlRegex)) {
            return (
                <a
                    key={i}
                    href={part}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                >
                    {part}
                </a>
            );
        }
        return part;
    });
}

export default function ExperienceSection() {
    const [openIds, setOpenIds] = useState(() => new Set(['aether']));
    const [selectedImage, setSelectedImage] = useState(null);
    const closeButtonRef = useRef(null);

    const allOpen = openIds.size === TIMELINE_DATA.length;

    const toggleItem = (id) => {
        setOpenIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const toggleAll = () => {
        if (allOpen) {
            setOpenIds(new Set());
        } else {
            setOpenIds(new Set(TIMELINE_DATA.map((item) => item.id)));
        }
    };

    useEffect(() => {
        if (!selectedImage) return;

        const previouslyFocused = document.activeElement;
        closeButtonRef.current?.focus();

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setSelectedImage(null);
        };
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            previouslyFocused?.focus();
        };
    }, [selectedImage]);

    return (
        <section id="experience" className={styles.section} aria-label="Experience and Education">
            <div className={styles.innerContainer}>
                <div className={styles.headerRow}>
                    <h2 className={styles.title}>Experience &amp; Education</h2>
                    <button type="button" onClick={toggleAll} className={styles.toggleAllBtn}>
                        {allOpen ? 'Collapse all' : 'Expand all'}
                    </button>
                </div>

                <div className={styles.cardList}>
                    {TIMELINE_DATA.map((item) => {
                        const isOpen = openIds.has(item.id);
                        return (
                            <article
                                key={item.id}
                                className={`${styles.card} ${isOpen ? styles.cardOpen : ''}`}
                            >
                                <button
                                    type="button"
                                    className={styles.trigger}
                                    onClick={() => toggleItem(item.id)}
                                    aria-expanded={isOpen}
                                >
                                    <div className={styles.triggerLeft}>
                                        {item.logo ? (
                                            <div className={styles.logoWrapper}>
                                                <Image
                                                    src={item.logo}
                                                    alt={`${item.company} logo`}
                                                    width={34}
                                                    height={34}
                                                    style={{ objectFit: 'contain' }}
                                                />
                                            </div>
                                        ) : (
                                            <div className={`${styles.initialsBadge} ${styles[`tint_${item.badgeColor}`]}`}>
                                                {item.initials}
                                            </div>
                                        )}
                                        <div className={styles.metaBlock}>
                                            <div className={styles.itemMeta}>
                                                <span className={styles.period}>{item.date}</span>
                                                <span className={styles.typeBadge}>{item.type}</span>
                                            </div>
                                            <h3 className={styles.roleTitle}>
                                                {item.role} <span className={styles.company}>· {item.company}</span>
                                            </h3>
                                        </div>
                                    </div>
                                    <span className={styles.chevron} aria-hidden="true">
                                        <FiChevronDown size={18} />
                                    </span>
                                </button>

                                <div className={styles.bodyWrap}>
                                    <div className={styles.bodyInner}>
                                        <div className={styles.bodyContent}>
                                            {item.description && (
                                                <div className={styles.description}>{formatText(item.description)}</div>
                                            )}

                                            {item.achievements && item.achievements.length > 0 && (
                                                <div className={styles.achievementsList}>
                                                    {item.achievements.map((achievement, idx) => (
                                                        <span key={idx} className={styles.chip}>
                                                            {achievement}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            {item.gallery && item.gallery.length > 0 && (
                                                <div className={styles.gallery}>
                                                    {item.gallery.map((img, idx) => (
                                                        <button
                                                            key={idx}
                                                            type="button"
                                                            className={styles.galleryItem}
                                                            onClick={() => setSelectedImage(img)}
                                                            aria-label={`View ${item.company} photo ${idx + 1} in full size`}
                                                        >
                                                            <Image
                                                                src={img}
                                                                alt={`${item.company} photo ${idx + 1}`}
                                                                fill
                                                                className={styles.galleryImg}
                                                                sizes="(max-width: 640px) 100vw, 200px"
                                                            />
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>

            {selectedImage && (
                <div
                    className={styles.modalOverlay}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Image preview"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        ref={closeButtonRef}
                        type="button"
                        className={styles.closeButton}
                        onClick={() => setSelectedImage(null)}
                        aria-label="Close image preview"
                    >
                        ×
                    </button>
                    <div
                        className={styles.modalImageWrapper}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={selectedImage}
                            alt="Expanded view"
                            fill
                            className={styles.modalImage}
                            quality={100}
                        />
                    </div>
                </div>
            )}
        </section>
    );
}
