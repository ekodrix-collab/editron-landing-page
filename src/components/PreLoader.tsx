"use client";

import Image from "next/image";

interface PreLoaderProps {
    visible: boolean;
    exit: boolean;
}

export default function PreLoader({ visible, exit }: PreLoaderProps) {
    if (!visible) return null;

    return (
        <div className={`loader-overlay ${exit ? "loader-exit" : ""}`}>
            {/* Film strip lines — top & bottom */}
            <div className="loader-film-strip loader-film-top">
                {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="loader-film-hole" />
                ))}
            </div>
            <div className="loader-film-strip loader-film-bottom">
                {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="loader-film-hole" />
                ))}
            </div>

            {/* Center content */}
            <div className="loader-center">
                {/* Rings */}
                <div className="loader-ring loader-ring-1" />
                <div className="loader-ring loader-ring-2" />
                <div className="loader-ring loader-ring-3" />

                {/* Logo */}
                <div className="loader-logo">
                    <Image
                        src="/logo2.png"
                        alt="Editron"
                        width={180}
                        height={180}
                        className="object-contain"
                        priority
                    />
                </div>
            </div>

            {/* Brand name */}
            <p className="loader-brand">editron</p>

            {/* Tagline */}
            <p className="loader-tagline">Video & Marketing Agency</p>

            {/* Progress bar */}
            <div className="loader-bar-wrap">
                <div className="loader-bar" />
            </div>
        </div>
    );
}