'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './ProjectCard.module.css';

export default function ProjectCard({
    title,
    description,
    tags = [],
    image,
    images,
    githubLink,
    demoLink,
    demoLabel = 'Live Demo',
}) {
    const gallery = images && images.length > 0 ? images : image ? [{ src: image, caption: title }] : [];
    const [activeIdx, setActiveIdx] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [tilt, setTilt] = useState('');

    const currentPhoto = gallery[activeIdx] || gallery[0];

    useEffect(() => {
        if (!lightboxOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setLightboxOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [lightboxOpen]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt(`perspective(700px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-3px)`);
    };

    return (
        <>
            <article
                className={styles.card}
                style={tilt ? { transform: tilt } : undefined}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setTilt('')}
            >
                {currentPhoto && (
                    <div
                        className={styles.imageHeader}
                        onClick={() => setLightboxOpen(true)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setLightboxOpen(true);
                            }
                        }}
                        aria-label={`Enlarge ${currentPhoto.caption || title}`}
                        title="Click to enlarge"
                    >
                        <Image
                            src={currentPhoto.src}
                            alt={currentPhoto.caption || title}
                            fill
                            className={styles.mainImage}
                            sizes="(max-width: 768px) 100vw, 420px"
                        />
                        {gallery.length > 1 && (
                            <span className={styles.counterBadge}>
                                {activeIdx + 1} / {gallery.length}
                            </span>
                        )}
                    </div>
                )}

                {gallery.length > 1 && (
                    <div className={styles.thumbStrip} aria-label={`${title} gallery thumbnails`}>
                        {gallery.map((item, idx) => (
                            <button
                                key={item.src}
                                type="button"
                                className={`${styles.thumbBtn} ${idx === activeIdx ? styles.thumbActive : ''}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveIdx(idx);
                                }}
                                aria-label={`Show photo ${idx + 1}: ${item.caption}`}
                                aria-pressed={idx === activeIdx}
                            >
                                <Image
                                    src={item.src}
                                    alt={item.caption}
                                    fill
                                    className={styles.thumbImg}
                                    sizes="120px"
                                />
                            </button>
                        ))}
                    </div>
                )}

                <div className={styles.content}>
                    <div className={styles.tags}>
                        {tags.map((tag, idx) => (
                            <span
                                key={tag}
                                className={`${styles.tag} ${idx === 0 ? styles.tagPrimary : ''}`}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <h2 className={styles.title}>{title}</h2>
                    <p className={styles.description}>{description}</p>

                    <div className={styles.links}>
                        {demoLink && (
                            <a href={demoLink} target="_blank" rel="noopener noreferrer" className={styles.link}>
                                {demoLabel} ↗
                            </a>
                        )}
                        {githubLink && (
                            <a href={githubLink} target="_blank" rel="noopener noreferrer" className={styles.link}>
                                GitHub ↗
                            </a>
                        )}
                    </div>
                </div>
            </article>

            {lightboxOpen && currentPhoto && (
                <div
                    className={styles.modalBackdrop}
                    role="dialog"
                    aria-modal="true"
                    aria-label={currentPhoto.caption || title}
                    onClick={() => setLightboxOpen(false)}
                >
                    <div className={styles.modalSheet} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.modalHeader}>
                            <span className={styles.modalTitle}>{currentPhoto.caption || title}</span>
                            <button
                                type="button"
                                className={styles.modalClose}
                                onClick={() => setLightboxOpen(false)}
                                aria-label="Close photo preview"
                            >
                                ✕
                            </button>
                        </div>
                        <div className={styles.modalImgWrap}>
                            <Image
                                src={currentPhoto.src}
                                alt={currentPhoto.caption || title}
                                fill
                                className={styles.modalImg}
                                sizes="90vw"
                                quality={95}
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
