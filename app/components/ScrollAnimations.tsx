'use client';
import { useEffect } from 'react';

export default function ScrollAnimations() {
    useEffect(() => {
        const timer = setTimeout(() => {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                        }
                    });
                },
                { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
            );

            const selectors = ['.animate-reveal', '.animate-reveal-left', '.animate-reveal-right'];
            selectors.forEach(sel => {
                document.querySelectorAll(sel).forEach(el => observer.observe(el));
            });
        }, 300);

        return () => clearTimeout(timer);
    }, []);

    return null;
}
