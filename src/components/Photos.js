'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import styles from './Photos.module.css';

const PHOTOS = [
    { id: 'wcp', src: '/assets/soin-cycling-wcp.jpg', alt: 'Cycling at West Coast Park' },
    { id: 'faber', src: '/assets/soin-mount-faber.jpg', alt: 'Mount Faber Hike' },
    { id: 'yac', src: '/assets/yac-group-pic.jpg', alt: 'Post YAC pitch' },
    { id: 'hnr', src: '/assets/hnr26-group.png', alt: 'Hack n Roll 26 group' },
];

export default function Photos() {
    const layerRef = useRef(null);
    const [cards, setCards] = useState(() =>
        PHOTOS.map((p, i) => ({
            ...p,
            x: i * 165,
            y: i % 2 === 0 ? 18 : 6,
            rot: [-6, -2, 2.5, 6][i],
            z: i + 1,
            dragging: false,
            hovered: false,
            velTilt: 0,
        }))
    );
    const [selectedPhoto, setSelectedPhoto] = useState(null);
    const topZRef = useRef(10);
    const dragRef = useRef(null);

    const layoutCards = useCallback((shuffled = false) => {
        const layer = layerRef.current;
        if (!layer) return;
        const w = layer.clientWidth || 760;
        const isNarrow = w < 620;
        const cardW = isNarrow ? Math.min(156, Math.floor((w - 28) / 2)) : 196;

        setCards((prev) =>
            prev.map((card, i) => {
                if (isNarrow) {
                    const col = i % 2;
                    const row = Math.floor(i / 2);
                    const gapX = Math.max(8, (w - cardW * 2) / 3);
                    const presets = [-3.5, 3, 2.5, -3];
                    const bx = gapX + col * (cardW + gapX);
                    const by = 8 + row * (cardW * 0.96 + 18);
                    return {
                        ...card,
                        x: bx + (shuffled ? Math.random() * 16 - 8 : 0),
                        y: by + (shuffled ? Math.random() * 14 - 7 : 0),
                        rot: shuffled ? Math.random() * 16 - 8 : presets[i],
                        z: i + 1,
                        dragging: false,
                        velTilt: 0,
                    };
                }
                const spread = Math.min(cardW * 0.88, (w - cardW) / 3.15);
                const totalSpan = spread * 3 + cardW;
                const startX = (w - totalSpan) / 2;
                const arcY = [22, 6, 10, 24];
                const arcRot = [-6.5, -2.2, 2.6, 6.2];
                const bx = startX + i * spread;
                const by = arcY[i];
                return {
                    ...card,
                    x: shuffled ? Math.max(8, Math.min(w - cardW - 8, bx + (Math.random() * 54 - 27))) : bx,
                    y: shuffled ? Math.max(4, Math.min(72, by + (Math.random() * 44 - 16))) : by,
                    rot: shuffled ? Math.random() * 24 - 12 : arcRot[i],
                    z: i + 1,
                    dragging: false,
                    velTilt: 0,
                };
            })
        );
        topZRef.current = 10;
    }, []);

    useEffect(() => {
        layoutCards(false);
        const onResize = () => layoutCards(false);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [layoutCards]);

    useEffect(() => {
        if (!selectedPhoto) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setSelectedPhoto(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedPhoto]);

    const handlePointerDown = (e, idx) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        topZRef.current += 1;
        const currentCard = cards[idx];
        dragRef.current = {
            idx,
            startX: e.clientX,
            startY: e.clientY,
            lastX: e.clientX,
            origX: currentCard.x,
            origY: currentCard.y,
            moved: false,
        };
        setCards((prev) =>
            prev.map((c, i) => (i === idx ? { ...c, dragging: true, z: topZRef.current, velTilt: 0 } : c))
        );
    };

    const handlePointerMove = (e, idx) => {
        const d = dragRef.current;
        if (!d || d.idx !== idx) return;
        const dx = e.clientX - d.startX;
        const dy = e.clientY - d.startY;
        if (Math.hypot(dx, dy) > 6) d.moved = true;
        const vx = e.clientX - d.lastX;
        d.lastX = e.clientX;

        const layer = layerRef.current;
        const cardW = e.currentTarget.offsetWidth || 196;
        const cardH = e.currentTarget.offsetHeight || 200;
        const maxX = Math.max(0, (layer?.clientWidth || 760) - cardW);
        const maxY = Math.max(0, (layer?.clientHeight || 290) - cardH + 24);
        const nextX = Math.max(-12, Math.min(maxX + 12, d.origX + dx));
        const nextY = Math.max(-10, Math.min(maxY, d.origY + dy));
        const velTilt = Math.max(-10, Math.min(10, vx * 0.55));

        setCards((prev) =>
            prev.map((c, i) => (i === idx ? { ...c, x: nextX, y: nextY, velTilt } : c))
        );
    };

    const handlePointerUp = (e, idx) => {
        const d = dragRef.current;
        if (!d || d.idx !== idx) return;
        try {
            e.currentTarget.releasePointerCapture(e.pointerId);
        } catch (_) {}
        const wasTap = !d.moved;
        dragRef.current = null;

        setCards((prev) =>
            prev.map((c, i) => (i === idx ? { ...c, dragging: false, velTilt: 0 } : c))
        );

        if (wasTap) {
            setSelectedPhoto(PHOTOS[idx]);
        }
    };

    return (
        <section className={styles.wrapper} aria-label="Photo moments">
            <div className={styles.desk}>
                <div className={styles.deskHeader}>
                    <span className={styles.hint}>Drag or tap a photo</span>
                    <div className={styles.controls}>
                        <button type="button" className={styles.deskBtn} onClick={() => layoutCards(true)}>
                            Shuffle
                        </button>
                        <button type="button" className={styles.deskBtn} onClick={() => layoutCards(false)}>
                            Tidy
                        </button>
                    </div>
                </div>

                <div ref={layerRef} className={styles.polaroidLayer}>
                    {cards.map((card, idx) => {
                        const scale = card.dragging ? 1.06 : card.hovered ? 1.045 : 1;
                        const extraY = card.dragging ? -4 : card.hovered ? -10 : 0;
                        const rot = card.dragging
                            ? card.rot + card.velTilt
                            : card.hovered
                              ? card.rot * 0.55
                              : card.rot;

                        return (
                            <div
                                key={card.id}
                                className={`${styles.polaroid} ${card.dragging ? styles.dragging : ''}`}
                                style={{
                                    zIndex: card.z,
                                    transform: `translate3d(${card.x}px, ${card.y + extraY}px, 0) rotate(${rot}deg) scale(${scale})`,
                                }}
                                onPointerEnter={() =>
                                    setCards((prev) => prev.map((c, i) => (i === idx ? { ...c, hovered: true } : c)))
                                }
                                onPointerLeave={() =>
                                    setCards((prev) => prev.map((c, i) => (i === idx ? { ...c, hovered: false } : c)))
                                }
                                onPointerDown={(e) => handlePointerDown(e, idx)}
                                onPointerMove={(e) => handlePointerMove(e, idx)}
                                onPointerUp={(e) => handlePointerUp(e, idx)}
                                onPointerCancel={(e) => handlePointerUp(e, idx)}
                            >
                                <div className={styles.frame}>
                                    <Image
                                        src={card.src}
                                        alt={card.alt}
                                        fill
                                        sizes="(max-width: 640px) 160px, 210px"
                                        className={styles.image}
                                        draggable={false}
                                    />
                                </div>
                                <p className={styles.caption}>{card.alt}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {selectedPhoto && (
                <div
                    className={styles.modalBackdrop}
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedPhoto.alt}
                    onClick={() => setSelectedPhoto(null)}
                >
                    <div className={styles.modalSheet} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.modalHeader}>
                            <span className={styles.modalTitle}>{selectedPhoto.alt}</span>
                            <button
                                type="button"
                                className={styles.modalClose}
                                onClick={() => setSelectedPhoto(null)}
                                aria-label="Close photo preview"
                            >
                                ✕
                            </button>
                        </div>
                        <div className={styles.modalImgWrap}>
                            <Image
                                src={selectedPhoto.src}
                                alt={selectedPhoto.alt}
                                fill
                                className={styles.modalImg}
                                sizes="90vw"
                                quality={95}
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
