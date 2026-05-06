"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

const HeroSection = () => {
  const imageRef = useRef(null);

  useEffect(() => {
    const imageElement = imageRef.current;
    if (!imageElement) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const scrollThreshold = 100;

      if (scrollPosition > scrollThreshold) {
        imageElement.classList.add("scrolled");
      } else {
        imageElement.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 py-16">

      {/* Heading */}
   <h1 className="text-5xl md:text-7xl lg:text-8xl gradient-title leading-none mt-[-192px]">
  Manage your Finances
  <span className="block">with intelligence</span>
</h1>

      {/* Subtext */}
      <p className="text-gray-600 max-w-2xl mb-8 text-lg">
        An AI-powered financial management platform that helps you track,
        analyze, and optimize your spending with real-time insights.
      </p>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">

        <Link
          href="/dashboard"
          className="px-8 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition"
        >
          Get Started
        </Link>

        <Link
          href="https://youtu.be/egS6fnZAdzk?si=nn079_uOO8XiqWc6"
          target="_blank"
          className="px-8 py-3 border rounded-md hover:bg-gray-100 transition"
        >
          Watch Demo
        </Link>

      </div>

      {/* Image with 3D + scroll effect */}
      <div className="hero-image-wrapper w-full max-w-5xl">
        <div ref={imageRef} className="hero-image">
          <Image
            src="/banner1.png"
            width={1280}
            height={720}
            alt="Dashboard preview"
            className="rounded-lg shadow-2xl border mx-auto"
            priority
          />
        </div>
      </div>

    </section>
  );
};

export default HeroSection;