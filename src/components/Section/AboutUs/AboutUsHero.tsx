import React from "react";
import Image from "next/image";
import Link from "next/link";

const AboutUsHero: React.FC = () => {
  return (
    <section className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[800px] flex items-center justify-center mt-24">
      {/* Background Image */}
      <Image
        src="/aboutUsHero.jpg"
        alt="About Us Background"
        fill
        style={{ objectFit: "cover" }}
        className="absolute inset-0 z-0"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0  bg-opacity-50 z-10"></div>

      {/* Content */}
      <div className="relative z-20 text-center px-4">
        <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-2">
          About Us
        </h1>

        {/* Breadcrumb */}
        <nav
          aria-label="breadcrumb"
          className="text-white text-sm sm:text-base"
        >
          <ol className="inline-flex space-x-2 justify-center">
            <li>
              <Link href="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li
              aria-current="page"
              className="before:content-['•'] before:mx-2"
            >
              About Us
            </li>
          </ol>
        </nav>
      </div>
    </section>
  );
};

export default AboutUsHero;
