import React from 'react';
import { ArrowUpRight, User, Send, Image as ImageIcon, FileText, BarChart3, Plus, Clock, Heart } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const Features = () => {
  return (
    <>
      {/* FEATURE 1: About Us / Simplifying */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              
              {/* Left Content */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-100 bg-gray-50 mb-6">
                   <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                   <span className="text-xs font-semibold text-gray-500 uppercase">About Us</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6 leading-tight">
                  Simplifying Social<br/>
                  <span className="font-serif italic font-normal">Media Management</span>
                </h2>
                <p className="text-gray-500 mb-8 leading-relaxed max-w-md">
                  Sociallyst helps brands, creators, and agencies manage social media with clarity and confidence.
                </p>

                <div className="grid grid-cols-3 gap-8 mb-10">
                   <div>
                      <h4 className="text-2xl font-bold text-gray-900">100K+</h4>
                      <p className="text-xs text-gray-500 mt-1">Active Users</p>
                   </div>
                   <div>
                      <h4 className="text-2xl font-bold text-gray-900">2M+</h4>
                      <p className="text-xs text-gray-500 mt-1">Posts Scheduled</p>
                   </div>
                   <div>
                      <h4 className="text-2xl font-bold text-gray-900">4.9</h4>
                      <p className="text-xs text-gray-500 mt-1">Average Rating</p>
                   </div>
                </div>

                <button className="flex items-center gap-2 bg-[#1a2e1a] text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-black transition-all">
                  Explore More
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Right Mockup: Chat Interface */}
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] border border-gray-100 p-6 max-w-lg mx-auto transform rotate-1 transition hover:rotate-0 duration-500">
                   {/* Header */}
                   <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-50">
                      <div className="flex items-center gap-3">
                         <img src="https://picsum.photos/100/100?man" alt="User" className="w-10 h-10 rounded-full object-cover" />
                         <div>
                            <h4 className="text-sm font-bold text-gray-900 flex items-center gap-1">Robert Smith <span className="text-gray-300">▼</span></h4>
                            <span className="text-[10px] text-green-500 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Online</span>
                         </div>
                      </div>
                      <MoreHorizontalIcon className="text-gray-400 w-5 h-5" />
                   </div>

                   {/* Body Mockup */}
                   <div className="flex gap-4 mb-6">
                      <div className="w-16 flex flex-col items-center gap-4 border-r border-gray-50 pr-4">
                         <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600"><User size={18}/></div>
                         <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600"><ImageIcon size={18}/></div>
                         <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600"><FileText size={18}/></div>
                      </div>
                      <div className="flex-1 space-y-4">
                          <div className="bg-gray-50 p-3 rounded-lg rounded-tl-none max-w-[80%]">
                             <p className="text-xs text-gray-600">Here are the latest stats for your post.</p>
                          </div>
                          <div className="flex justify-end">
                              <div className="bg-[#1a2e1a] p-3 rounded-lg rounded-tr-none max-w-[80%] text-white">
                                  <p className="text-xs">Looks great! Schedule it for tomorrow.</p>
                              </div>
                          </div>
                           {/* Input Area */}
                          <div className="mt-4 flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2">
                              <span className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-gray-400 text-xs">+</span>
                              <input type="text" placeholder="Type something..." className="flex-1 text-xs outline-none bg-transparent" />
                              <Send className="w-4 h-4 text-[#1a2e1a]" />
                          </div>
                      </div>
                   </div>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FEATURE 2: Grid of Tools */}
      <section className="bg-[#F3F5F7] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal animation="fade-up">
              <div className="text-center max-w-2xl mx-auto mb-16">
                   <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 bg-white mb-4">
                      <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Core Social Marketing Tools</span>
                   </div>
                   <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
                      Everything You Need to<br/>
                      <span className="font-serif italic font-normal">Manage Social Media</span>
                   </h2>
                   <p className="text-gray-500 text-sm">
                      Plan content, automate publishing, and track performance with powerful tools designed to simplify social media marketing workflows.
                   </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Card 1: Content Planning */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-6">
                          <h3 className="font-semibold text-gray-900">Content Planning</h3>
                          <ArrowUpRight className="w-4 h-4 text-gray-400" />
                      </div>
                      {/* Visual */}
                      <div className="bg-gray-50 rounded-xl p-4 mb-4 h-48 relative overflow-hidden group">
                          <div className="absolute top-4 left-4 right-4 bg-white rounded-lg p-3 shadow-sm z-10">
                               <div className="flex justify-between text-[10px] text-gray-400 mb-2">
                                   <span>Upcoming Post</span>
                                   <span>Create By: Jhon D.</span>
                               </div>
                               <div className="h-20 w-full bg-green-100 rounded-md overflow-hidden mb-2">
                                  <img src="https://picsum.photos/300/100?abstract" className="w-full h-full object-cover opacity-80" />
                                </div>
                               <div className="h-1.5 w-2/3 bg-gray-100 rounded-full mb-1"></div>
                               <div className="h-1.5 w-1/2 bg-gray-100 rounded-full"></div>
                          </div>
                          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-green-200/50 rounded-full blur-xl"></div>
                      </div>
                      <h4 className="font-bold text-lg mb-2">Content Planning</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                          Plan, organize, and manage posts across platforms using a clean, drag-and-drop content calendar.
                      </p>
                  </div>

                  {/* Card 2: Performance Analytics */}
                   <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-6">
                          <h3 className="font-semibold text-gray-900">Performance Analytics</h3>
                          <BarChart3 className="w-4 h-4 text-gray-400" />
                      </div>
                       {/* Visual */}
                       <div className="bg-gray-50 rounded-xl p-4 mb-4 h-48 flex items-center justify-center relative">
                          <div className="bg-white p-4 rounded-xl shadow-sm w-full max-w-[200px] text-center">
                              <div className="flex justify-between items-center mb-4">
                                  <div className="p-1.5 bg-[#1a2e1a] rounded-lg">
                                      <BarChart3 className="w-3 h-3 text-white" />
                                  </div>
                                  <span className="text-[10px] text-gray-400">Total Followers</span>
                              </div>
                              <div className="relative h-24 flex items-center justify-center">
                                  {/* Gauge Arc Simulation */}
                                  <div className="w-20 h-20 rounded-full border-4 border-gray-100 border-t-[#1a2e1a] border-r-[#1a2e1a] rotate-[-45deg]"></div>
                                  <div className="absolute text-center">
                                      <span className="text-xl font-bold text-gray-900 block">35%</span>
                                      <span className="text-[8px] text-green-500">↑</span>
                                  </div>
                              </div>
                              <p className="text-[8px] text-gray-400 mt-1">Best time to post insights</p>
                          </div>
                      </div>
                       <h4 className="font-bold text-lg mb-2">Performance Analytics</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                          Track reach, engagement, and audience growth with clear, easy-to-understand performance insights.
                      </p>
                  </div>

                  {/* Card 3: Smart Scheduling */}
                   <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-6">
                          <h3 className="font-semibold text-gray-900">Smart Scheduling</h3>
                          <div className="w-5 h-5 rounded-full bg-gray-900 flex items-center justify-center text-white text-xs">+</div>
                      </div>
                       {/* Visual */}
                       <div className="bg-gray-50 rounded-xl p-4 mb-4 h-48 overflow-hidden relative">
                           <div className="space-y-2">
                               {[1,2,3].map((i) => (
                                   <div key={i} className="bg-white p-2 rounded-lg flex items-center gap-2 shadow-sm transform scale-95 opacity-80 origin-top">
                                       <img src={`https://picsum.photos/40/40?random=${i}`} className="w-8 h-8 rounded-md object-cover" />
                                       <div className="flex-1">
                                           <div className="h-1.5 w-16 bg-gray-200 rounded-full mb-1"></div>
                                           <div className="h-1.5 w-10 bg-gray-100 rounded-full"></div>
                                       </div>
                                   </div>
                               ))}
                           </div>
                           <div className="absolute inset-0 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none"></div>
                      </div>
                      <h4 className="font-bold text-lg mb-2">Smart Scheduling</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                          Automatically publish content at the best time using engagement-based scheduling recommendations.
                      </p>
                  </div>

              </div>
            </ScrollReveal>
        </div>
      </section>

      {/* FEATURE 3: Flexible Tools (Team) */}
      <section className="bg-[#F3F5F7] pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal animation="fade-up">
              <div className="bg-white rounded-[2rem] p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                  
                  {/* Text Content */}
                  <div className="flex-1">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 bg-gray-50 mb-6">
                          <span className="w-3 h-3 border border-gray-400 rounded-full"></span>
                          <span className="text-xs font-semibold text-gray-500 uppercase">Built For Teams</span>
                      </div>
                      <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-8">
                          Flexible Tools for<br/>
                          Every <span className="font-serif italic font-normal">Social Team</span>
                      </h2>

                      <div className="space-y-8">
                          <div className="flex gap-4">
                              <div className="mt-1"><Plus className="w-4 h-4 text-gray-400" /></div>
                              <div>
                                  <h4 className="text-sm font-bold text-gray-900 mb-1">Built for Every Social Media Team</h4>
                                  <p className="text-xs text-gray-500 leading-relaxed">Designed to support brands, agencies, and creators with the tools they need to plan, publish, and grow across social platforms.</p>
                              </div>
                          </div>
                           <div className="flex gap-4">
                               <div className="mt-1"><User className="w-4 h-4 text-gray-400" /></div>
                              <div>
                                  <h4 className="text-sm font-bold text-gray-900 mb-1">Grow Brand Presence Consistently</h4>
                              </div>
                          </div>
                          <div className="flex gap-4">
                               <div className="mt-1"><Clock className="w-4 h-4 text-gray-400" /></div>
                              <div>
                                  <h4 className="text-sm font-bold text-gray-900 mb-1">Create, Post, and Grow Faster</h4>
                              </div>
                          </div>
                      </div>
                      
                      <button className="mt-10 flex items-center gap-2 bg-[#1a2e1a] text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-black transition-all">
                          Explore More
                          <ArrowUpRight className="w-4 h-4" />
                      </button>
                  </div>

                  {/* Right Image */}
                  <div className="flex-1 w-full max-w-md">
                      <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
                          <img src="https://picsum.photos/600/800?woman" alt="Team Member" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                          
                          {/* Overlay Elements */}
                          <div className="absolute top-1/2 left-4 bg-white/90 backdrop-blur-md px-3 py-2 rounded-xl rounded-bl-none shadow-lg flex items-center gap-2 max-w-[200px] animate-pulse">
                              <img src="https://picsum.photos/40/40?man" className="w-6 h-6 rounded-full" />
                              <p className="text-[10px] font-medium text-gray-800">I love this</p>
                          </div>
                           <div className="absolute top-[60%] left-10 bg-white/90 backdrop-blur-md px-3 py-2 rounded-xl rounded-bl-none shadow-lg flex items-center gap-2 mt-4">
                              <img src="https://picsum.photos/40/40?woman2" className="w-6 h-6 rounded-full" />
                              <p className="text-[10px] font-medium text-gray-800">So beautiful @lorian47</p>
                          </div>

                          <div className="absolute bottom-6 left-6 right-6">
                               <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-xl p-3">
                                  <div className="flex justify-between text-white text-xs mb-2">
                                      <span>View All Comments</span>
                                      <div className="flex flex-col items-center">
                                          <Heart className="w-4 h-4 fill-white text-white" />
                                          <span className="text-[8px]">1.3k</span>
                                      </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                       <div className="px-2 py-1 bg-black/40 rounded-full text-[10px] text-white">@Reply</div>
                                       <div className="flex -space-x-1">
                                           <img src="https://picsum.photos/20/20?1" className="w-4 h-4 rounded-full border border-white" />
                                           <img src="https://picsum.photos/20/20?2" className="w-4 h-4 rounded-full border border-white" />
                                           <img src="https://picsum.photos/20/20?3" className="w-4 h-4 rounded-full border border-white" />
                                       </div>
                                  </div>
                               </div>
                          </div>
                      </div>
                  </div>

              </div>
            </ScrollReveal>
        </div>
      </section>
    </>
  );
};

// Helper for the "More" icon in the mockup
const MoreHorizontalIcon = ({className}: {className?: string}) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
)