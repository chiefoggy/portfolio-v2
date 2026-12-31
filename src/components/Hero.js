'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiMail, FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';
import styles from './Hero.module.css';

export default function Hero() {
    const [boing, setBoing] = useState(false);

    const triggerBoing = () => {
        setBoing(false);
        requestAnimationFrame(() => setBoing(true));
    };

    return (
        <section className={styles.section}>
            <div className={styles.imageWrapper}>
                <button
                    type="button"
                    onClick={triggerBoing}
                    onAnimationEnd={() => setBoing(false)}
                    className={`${styles.avatarBtn} ${boing ? styles.boing : ''}`}
                    aria-label="Soin Wei Dong"
                >
                    <span className={styles.wavePill} aria-hidden="true">👋</span>
                    <Image
                        src="/profile.jpg"
                        alt="Soin Wei Dong"
                        width={72}
                        height={72}
                        className={styles.profileImage}
                        priority
                    />
                </button>
            </div>
            <h1 className={styles.heading}>
                Hello, I&apos;m Wei Dong.
            </h1>
            <p className={styles.subtitle}>
                Software developer, tinkerer, learner.
            </p>
            <div className={styles.bio}>
                <p>
                    I&apos;m Wei Dong, a JC graduate who loves building things with code. Currently a full-time National Serviceman.
                </p>
                <p>
                    Incoming NUS Computer Science student.
                </p>
                <p>
                    Co-founded <a href="https://www.projectquik.co" target="_blank" rel="noopener noreferrer">Project Quik</a> to make game development faster and easier for indie creators
                </p>
                <p>
                    Previously interned at <a href="https://aether.sutd.edu.sg/" target="_blank" rel="noopener noreferrer">AETHER</a>.
                </p>
            </div>
            <div className={styles.socials}>
                <a href="mailto:soinweidong@gmail.com" className={styles.socialLink} aria-label="Email" title="Email">
                    <FiMail />
                </a>
                <a href="https://github.com/chiefoggy" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub" title="GitHub">
                    <FiGithub />
                </a>
                <a href="https://www.linkedin.com/in/soinweidong" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn" title="LinkedIn">
                    <FiLinkedin />
                </a>
                <a href="https://instagram.com/weidongsoin" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram" title="Instagram">
                    <FiInstagram />
                </a>
            </div>
        </section>
    );
}
