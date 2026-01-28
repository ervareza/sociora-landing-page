import React, { useState, useEffect } from 'react';
import { ScrollReveal } from '../ScrollReveal';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const data = [
  { name: 'Mon', followers: 4000, engagement: 2400 },
  { name: 'Tue', followers: 3000, engagement: 1398 },
  { name: 'Wed', followers: 2000, engagement: 9800 },
  { name: 'Thu', followers: 2780, engagement: 3908 },
  { name: 'Fri', followers: 1890, engagement: 4800 },
  { name: 'Sat', followers: 2390, engagement: 3800 },
  { name: 'Sun', followers: 3490, engagement: 4300 },
];

export const AnalyticsPage = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Small delay to allow layout to settle
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16">
            <ScrollReveal>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Performance Overview</h1>
                <p className="text-gray-500">Real-time data for all your connected profiles.</p>
            </ScrollReveal>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
                { label: "Total Followers", val: "124.5K", change: "+12%", color: "text-green-600" },
                { label: "Engagement Rate", val: "5.8%", change: "+0.4%", color: "text-green-600" },
                { label: "Impressions", val: "2.1M", change: "+24%", color: "text-green-600" },
                { label: "Avg. Likes", val: "4.2K", change: "-2%", color: "text-red-500" },
            ].map((stat, i) => (
                <ScrollReveal key={i} delay={i * 50} animation="fade-in">
                    <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50">
                        <p className="text-sm text-gray-500 mb-2">{stat.label}</p>
                        <div className="flex items-end gap-3">
                            <span className="text-3xl font-bold text-gray-900">{stat.val}</span>
                            <span className={`text-xs font-medium ${stat.color} mb-1.5`}>{stat.change}</span>
                        </div>
                    </div>
                </ScrollReveal>
            ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <ScrollReveal className="lg:col-span-2 p-8 border border-gray-100 rounded-3xl shadow-sm bg-white">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Audience Growth</h3>
                <div className="h-80 w-full">
                    {mounted && (
                      <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={data}>
                              <defs>
                                  <linearGradient id="colorFol" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="#1a2e1a" stopOpacity={0.1}/>
                                      <stop offset="95%" stopColor="#1a2e1a" stopOpacity={0}/>
                                  </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                              <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                              <Tooltip 
                                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} 
                              />
                              <Area type="monotone" dataKey="followers" stroke="#1a2e1a" strokeWidth={3} fillOpacity={1} fill="url(#colorFol)" />
                          </AreaChart>
                      </ResponsiveContainer>
                    )}
                </div>
            </ScrollReveal>

            <ScrollReveal delay={200} className="p-8 border border-gray-100 rounded-3xl shadow-sm bg-white">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Engagement Source</h3>
                <div className="h-80 w-full">
                    {mounted && (
                      <ResponsiveContainer width="100%" height="100%">
                           <BarChart data={data}>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10}} />
                              <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{ borderRadius: '8px' }}/>
                              <Bar dataKey="engagement" fill="#2F4F2F" radius={[4, 4, 0, 0]} />
                          </BarChart>
                      </ResponsiveContainer>
                    )}
                </div>
            </ScrollReveal>
        </div>
      </div>
    </div>
  );
};