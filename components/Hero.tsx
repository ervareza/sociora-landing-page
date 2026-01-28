import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Share2, ChevronDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const pieData = [
  { name: '13-17', value: 15, color: '#4d7c4d' },
  { name: '18-28', value: 55, color: '#0f1f0f' }, // Darkest
  { name: '29-48', value: 20, color: '#2f4f2f' },
  { name: 'Others', value: 10, color: '#8fb58f' },
];

export const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
      {/* Background Image / Gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute bottom-0 w-full h-1/2 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] bg-cover bg-bottom opacity-20 mix-blend-multiply"></div>
          <div className="absolute bottom-0 w-full h-full bg-gradient-to-t from-[#F3F5F7] via-transparent to-[#F3F5F7]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        {/* Tagline Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 bg-white shadow-sm mb-8 transition-transform hover:scale-105 cursor-default">
          <Share2 className="w-3.5 h-3.5 text-gray-600" />
          <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">Manage Social Media Better</span>
        </div>

        {/* Headline */}
        <h1 className="max-w-4xl text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-brand-dark mb-6 leading-[1.1]">
          Smarter Social <span className="font-serif italic font-normal">Media Marketing</span>,<br />
          Powered by Real Insights
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl text-lg text-gray-500 mb-10 leading-relaxed">
          Plan, schedule, and analyze social media content from one dashboard. Grow faster with data-driven insights and automated performance tracking.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
          <button className="group flex items-center gap-2 bg-[#1a2e1a] text-white px-6 py-3.5 rounded-lg text-sm font-medium hover:bg-black transition-all shadow-lg hover:shadow-xl">
            Start Free Trial
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button className="group flex items-center gap-2 bg-gray-200/50 hover:bg-white text-gray-800 border border-gray-200 px-6 py-3.5 rounded-lg text-sm font-medium transition-all shadow-sm hover:shadow-md">
            Learn More
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* MOCKUP CONTAINER */}
        <div className="relative w-full max-w-5xl mx-auto h-[500px] md:h-[600px] flex justify-center items-end">
          
          {/* Floating Card Left: Social Stats */}
          <div className="absolute left-0 top-20 md:left-10 md:top-32 w-64 bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-white z-20 hidden md:block animate-fade-in-up delay-100">
            <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span> Facebook
            </h3>
            <div className="space-y-4 mb-6">
               <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                 <div className="h-full bg-gray-300 w-3/4 rounded-full"></div>
               </div>
               <div className="flex justify-between text-[10px] text-gray-400 font-medium">
                  <span>Like 7k</span>
                  <span>Comment 5k</span>
                  <span>Share 3k</span>
               </div>
            </div>

            <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-500"></span> Twitter
            </h3>
            <div className="space-y-4 mb-6">
               <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                 <div className="h-full bg-[#1a2e1a] w-1/2 rounded-full"></div>
               </div>
               <div className="flex justify-between text-[10px] text-gray-400 font-medium">
                  <span>Like 8.1k</span>
                  <span>Comment 3.1k</span>
                  <span>Share 7.1k</span>
               </div>
            </div>

            <h3 className="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-pink-500"></span> Instagram
            </h3>
             <div className="space-y-4">
               <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                 <div className="h-full bg-gray-800 w-4/5 rounded-full"></div>
               </div>
                <div className="flex justify-between text-[10px] text-gray-400 font-medium">
                  <span>Like 80k</span>
                  <span>Comment 9k</span>
                  <span>Share 5k</span>
               </div>
            </div>
          </div>

          {/* Central Phone Mockup */}
          <div className="relative z-30 w-[300px] h-[580px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl ring-1 ring-gray-900/5 transform translate-y-12">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-7 bg-black rounded-b-2xl z-40"></div>
            
            {/* Screen Content */}
            <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative flex flex-col">
              {/* Header Image */}
              <div className="h-2/3 w-full relative">
                 <img src="https://picsum.photos/400/600?nature" alt="Nature" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60"></div>
                 
                 {/* Floating Date Card */}
                 <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 w-[90%] bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-lg">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <p className="text-[10px] text-gray-500 mb-0.5">9 January 2026</p>
                            <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-bold text-gray-900">50K</span>
                                <span className="text-[10px] text-green-600 font-medium bg-green-100 px-1 rounded">+3.2% ↑</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-gray-400">Total<br/>Flowers</p>
                        </div>
                    </div>
                    {/* Progress Dots */}
                    <div className="flex gap-1 mt-2">
                         <div className="h-1.5 w-8 bg-gray-800 rounded-full"></div>
                         <div className="h-1.5 w-6 bg-gray-300 rounded-full"></div>
                         <div className="h-1.5 w-4 bg-gray-300 rounded-full"></div>
                    </div>
                    <div className="flex justify-between mt-3 text-[10px] text-gray-500">
                        <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-gray-800"></span> 44.3%</div>
                        <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span> 25.7%</div>
                        <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span> 20.1%</div>
                    </div>
                 </div>

                 {/* Branding */}
                 <div className="absolute bottom-8 left-6 flex items-center gap-2 text-white/90">
                     <Share2 className="w-5 h-5" />
                     <span className="text-lg font-bold tracking-widest">SOCIORA</span>
                 </div>
              </div>

              {/* Bottom Card - Social Activity */}
              <div className="flex-1 bg-white p-5 pt-6 relative -mt-4 rounded-t-3xl z-10">
                  <h4 className="text-xs font-semibold text-gray-900 mb-3">Social Activity</h4>
                  <div className="grid grid-cols-3 gap-2">
                      <div className="bg-gray-50 p-2 rounded-lg text-center">
                          <p className="text-[10px] text-gray-500">7.8K <span className="text-green-500">↑</span></p>
                          <p className="text-[9px] text-gray-400 mt-1">Flowers</p>
                      </div>
                      <div className="bg-gray-50 p-2 rounded-lg text-center">
                          <p className="text-[10px] text-gray-500">1.4K <span className="text-red-500">↓</span></p>
                          <p className="text-[9px] text-gray-400 mt-1">Flowers</p>
                      </div>
                      <div className="bg-gray-50 p-2 rounded-lg text-center">
                          <p className="text-[10px] text-gray-500">3.5K <span className="text-green-500">↑</span></p>
                          <p className="text-[9px] text-gray-400 mt-1">Flowers</p>
                      </div>
                  </div>
                  <div className="flex justify-between mt-4 border-t border-gray-100 pt-3">
                      <div className="text-center">
                          <div className="text-xs font-bold text-gray-800">2,733</div>
                          <div className="text-[8px] text-gray-400 uppercase">Comments</div>
                      </div>
                       <div className="text-center">
                          <div className="text-xs font-bold text-gray-800">45,582</div>
                          <div className="text-[8px] text-gray-400 uppercase">Like</div>
                      </div>
                       <div className="text-center">
                          <div className="text-xs font-bold text-gray-800">5,743</div>
                          <div className="text-[8px] text-gray-400 uppercase">Comments</div>
                      </div>
                  </div>
              </div>
            </div>
          </div>

          {/* Floating Card Right: Analytics */}
          <div className="absolute right-0 top-32 md:right-10 md:top-40 w-64 h-72 bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-white z-20 hidden md:flex flex-col animate-fade-in-up delay-200">
             <div className="flex justify-between items-center mb-1">
                 <div>
                    <h3 className="text-sm font-semibold text-gray-800">Age Insights</h3>
                    <p className="text-[10px] text-gray-500">Today</p>
                 </div>
                 <button className="flex items-center text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-600">All <ChevronDown className="w-3 h-3 ml-1"/></button>
             </div>
             
             {/* Chart */}
             <div className="flex-1 min-h-[160px] relative -ml-4">
                 {mounted && (
                   <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                          <Pie
                              data={pieData}
                              cx="50%"
                              cy="50%"
                              innerRadius={40}
                              outerRadius={70}
                              paddingAngle={0}
                              dataKey="value"
                              stroke="none"
                          >
                              {pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                          </Pie>
                      </PieChart>
                   </ResponsiveContainer>
                 )}
                 {/* Center Text */}
                 <div className="absolute inset-0 flex items-center justify-center pl-4 pt-1 pointer-events-none">
                     <span className="text-xl font-bold text-white">55%</span>
                 </div>
             </div>
             
             {/* Legend */}
             <div className="flex justify-between gap-1 text-[9px] text-gray-500 mt-2">
                 <div className="flex flex-col items-center gap-1">
                     <div className="w-2 h-2 rounded-full bg-[#4d7c4d]"></div>
                     13-17 Age
                 </div>
                 <div className="flex flex-col items-center gap-1">
                     <div className="w-2 h-2 rounded-full bg-[#0f1f0f]"></div>
                     18-28 Age
                 </div>
                 <div className="flex flex-col items-center gap-1">
                     <div className="w-2 h-2 rounded-full bg-[#2f4f2f]"></div>
                     29-48 Age
                 </div>
                 <div className="flex flex-col items-center gap-1">
                     <div className="w-2 h-2 rounded-full bg-[#8fb58f]"></div>
                     Others
                 </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};