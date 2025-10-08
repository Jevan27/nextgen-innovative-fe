// src/components/HeroBanner/HeroBanner.jsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import cube from "../../assets/cube.svg";

export default function HeroBanner() {
  const bgRef = useRef(null);

  useEffect(() => {
  gsap.to(bgRef.current, {
    background: "linear-gradient(405deg, #0f3443, #34e89e)",
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut",
  });
}, []);


  return (
    <div className="relative rounded-2xl overflow-hidden w-full h-full">
      {/* Animated Background */}
      <div
  ref={bgRef}
  className="absolute inset-0"
  style={{
    background: "linear-gradient(45deg, #0f3443, #34e89e)",
  }}
></div>



      {/* Content */}
      <div className="relative p-8 flex flex-col justify-center text-white w-full h-full">
        <div className="flex items-center space-x-6">
          {/* Cube Image */}
          <img
            src={cube}
            alt="Quantum Cube"
            className="w-40 h-40 object-contain"
          />

          {/* Text Content */}
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Quantum Computing: <br />
              The Next Frontier
            </h1>
            <p className="text-sm text-gray-200">
              Unlocking exponential processing power
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
