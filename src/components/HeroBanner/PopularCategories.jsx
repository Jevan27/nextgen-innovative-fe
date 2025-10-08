// src/components/HeroBanner/PopularCategories.jsx
import React from "react";
import { Cpu, Shield, Rocket } from "lucide-react";

export default function PopularCategories() {
  return (
    <div className="bg-white rounded-2xl shadow p-6 w-full h-full">
      <h2 className="font-semibold mb-4">POPULAR CATEGORIES</h2>

      <ul className="space-y-3">
        <li className="flex items-center space-x-2">
          <Cpu className="w-5 h-5 text-teal-500" />
          <span>AI & Computing</span>
        </li>
        <li className="flex items-center space-x-2">
          <Shield className="w-5 h-5 text-teal-500" />
          <span>Cybersecurity</span>
        </li>
        <li className="flex items-center space-x-2">
          <Rocket className="w-5 h-5 text-teal-500" />
          <span>New Tech</span>
        </li>
      </ul>

      {/* Newsletter */}
      <div className="mt-6">
        <p className="text-sm mb-2">Subscribe to Newsletter</p>
        <input
          type="email"
          placeholder="Subscribe to Newsletter"
          className="w-full px-3 py-2 border rounded-lg text-sm"
        />
      </div>
    </div>
  );
}
