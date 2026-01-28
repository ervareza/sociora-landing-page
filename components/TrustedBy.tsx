import React from 'react';
import { Hexagon, Triangle, Circle, Box, Layers } from 'lucide-react';

export const TrustedBy = () => {
  return (
    <section className="bg-[#F3F5F7] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-medium text-gray-500 mb-8 uppercase tracking-wide">Trusted by 104+ Businesses</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale transition-all duration-500 hover:grayscale-0 hover:opacity-100">
            {/* Logo 1 */}
            <div className="flex items-center gap-2 group">
                <Hexagon className="w-6 h-6 fill-gray-800 text-transparent" />
                <span className="text-xl font-bold text-gray-800">CoreOS</span>
            </div>
             {/* Logo 2 */}
            <div className="flex items-center gap-2 group">
                <Layers className="w-6 h-6 fill-gray-800 text-transparent" />
                <span className="text-xl font-bold text-gray-800">Leapyear</span>
            </div>
             {/* Logo 3 */}
            <div className="flex items-center gap-2 group">
                <Circle className="w-6 h-6 stroke-[3] text-gray-800" />
                <span className="text-xl font-bold text-gray-800">EasyTax</span>
            </div>
             {/* Logo 4 */}
             <div className="flex items-center gap-2 group">
                <Triangle className="w-6 h-6 fill-gray-800 text-transparent rotate-180" />
                <span className="text-xl font-bold text-gray-800">Foresight</span>
            </div>
             {/* Logo 5 */}
             <div className="flex items-center gap-2 group">
                <Box className="w-6 h-6 text-gray-800 stroke-[2.5]" />
                <span className="text-xl font-bold text-gray-800">Peregrin</span>
            </div>
        </div>
      </div>
    </section>
  );
};