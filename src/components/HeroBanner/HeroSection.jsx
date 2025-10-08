// src/components/HeroBanner/HeroSection.jsx
import React from "react";
import HeroBanner from "./HeroBanner";
import PopularCategories from "./PopularCategories";

export default function HeroSection({ cubeImage }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 p-8">
      {/* Left: Hero Banner */}
      <div className="col-span-2">
        <HeroBanner image={cubeImage} />
      </div>

      {/* Right: Sidebar */}
      <div>
        <PopularCategories />
      </div>
    </div>
  );
}
