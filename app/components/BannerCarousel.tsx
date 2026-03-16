'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface BannerCarouselProps {
    images: string[];
    interval?: number;
}

export default function BannerCarousel({
    images,
    interval = 5000,
}: BannerCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (!images || images.length <= 1) return;

        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => {
                const nextIndex = prevIndex + 1;
                return nextIndex >= images.length ? 0 : nextIndex;
            });
        }, interval);

        return () => clearInterval(timer);
    }, [images, interval]);

    if (!images || images.length === 0) {
        return null;
    }

    return (
        <div className="w-screen">
            {/* container 16:9 full width */}
            <div
                className="relative w-screen overflow-hidden"
                style={{ paddingBottom: '56.25%' }} // 16:9
            >
                {images.map((image, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        <Image
                            src={image}
                            alt={`Banner ${index + 1}`}
                            fill
                            className="object-cover object-center"
                            priority={index === 0}
                            sizes="100vw"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}