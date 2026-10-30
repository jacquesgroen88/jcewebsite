import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import Card from './Card';

// Deep link: /about#testimonial (used by the company profile PDF) lands on the video.
// Runs after the route's scroll-to-top and page transition, hence the delay.
const ANCHOR = 'testimonial';

const TestimonialVideo: React.FC = () => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.location.hash !== '#' + ANCHOR) return;
        const t = window.setTimeout(() => {
            const el = ref.current;
            if (!el) return;
            const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
            if (lenis) lenis.scrollTo(el, { offset: -40 });
            else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 700);
        return () => window.clearTimeout(t);
    }, []);

    return (
        <div id={ANCHOR} ref={ref} className="py-24 px-6 relative overflow-hidden scroll-mt-10">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <span className="text-accent font-mono text-sm uppercase tracking-[0.3em] block reveal opacity-100 translate-y-0 transition-all duration-700">Testimonial</span>
                    <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter reveal opacity-100 translate-y-0 transition-all duration-700 delay-100">
                        What it's like <span className="gradient-shimmer">Working with us</span>
                    </h2>
                </div>

                <Card hasBeam className="bg-surface/30 border-white/5 backdrop-blur-2xl p-4 md:p-8 rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-inner">
                        <iframe
                            className="w-full h-full object-cover"
                            src="https://www.youtube.com/embed/2d5--NEjXRQ?si=kGyxt_qOUI75OakI"
                            title="JCE Media Testimonial"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>

                        {/* Decoractive Y2K Corner Elements */}
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent/40 rounded-tl-xl pointer-events-none" />
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent/40 rounded-br-xl pointer-events-none" />
                    </div>


                </Card>
            </div>
        </div>
    );
};

export default TestimonialVideo;
