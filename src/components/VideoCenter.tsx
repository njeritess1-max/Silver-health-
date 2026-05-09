import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Calendar, 
  Search, 
  Clock, 
  User, 
  ChevronLeft, 
  ChevronRight, 
  FileText, 
  MessageSquare,
  Phone,
  Video,
  Info,
  CheckCircle2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---

interface VideoResource {
  id: string;
  title: string;
  category: string;
  doctor: string;
  duration: string;
  thumbnail: string;
  description: string;
  date: string;
}

interface Webinar {
  id: string;
  title: string;
  doctor: string;
  date: string;
  time: string;
  description: string;
}

// --- Mock Data ---

const CATEGORIES = [
  "All Resources",
  "Understanding Your Health",
  "Daily Wellness",
  "Your Medications",
  "For Caregivers"
];

const VIDEOS: VideoResource[] = [
  {
    id: "v1",
    title: "Managing Hypertension at Home",
    category: "Understanding Your Health",
    doctor: "Dr. Sarah Chen",
    duration: "12:45",
    thumbnail: "https://picsum.photos/seed/health1/800/600",
    description: "Simple steps to monitor and manage your blood pressure daily.",
    date: "May 2026"
  },
  {
    id: "v2",
    title: "Morning Chair Yoga for Mobility",
    category: "Daily Wellness",
    doctor: "Nurse Elena Rodriguez",
    duration: "15:20",
    thumbnail: "https://picsum.photos/seed/wellness1/800/600",
    description: "Gentle exercises you can do from the comfort of your favorite chair.",
    date: "April 2026"
  },
  {
    id: "v3",
    title: "Understanding Your Prescription Labels",
    category: "Your Medications",
    doctor: "Pharmacist David Kim",
    duration: "08:10",
    thumbnail: "https://picsum.photos/seed/meds1/800/600",
    description: "A guide to reading and understanding drug labels and dosage instructions.",
    date: "May 2026"
  },
  {
    id: "v4",
    title: "Dementia Care: Communication Tips",
    category: "For Caregivers",
    doctor: "Dr. Michael Ross",
    duration: "20:30",
    thumbnail: "https://picsum.photos/seed/care1/800/600",
    description: "How to effectively communicate and support loved ones with memory loss.",
    date: "March 2026"
  },
  {
    id: "v5",
    title: "Balanced Nutrition for Seniors",
    category: "Daily Wellness",
    doctor: "Dietitian Emily White",
    duration: "10:15",
    thumbnail: "https://picsum.photos/seed/nutrition1/800/600",
    description: "Easy-to-prepare meals that provide essential nutrients for aging bodies.",
    date: "May 2026"
  },
  {
    id: "v6",
    title: "Preventing Falls in the Bedroom",
    category: "Daily Wellness",
    doctor: "PT James Wilson",
    duration: "07:45",
    thumbnail: "https://picsum.photos/seed/home1/800/600",
    description: "Practical home modifications to keep your living space safe.",
    date: "April 2026"
  },
  {
    id: "v7",
    title: "Arthritis Pain Management",
    category: "Understanding Your Health",
    doctor: "Dr. Lisa Thompson",
    duration: "18:20",
    thumbnail: "https://picsum.photos/seed/joint1/800/600",
    description: "Medical and lifestyle approaches to reducing chronic joint pain.",
    date: "February 2026"
  },
  {
    id: "v8",
    title: "Sleep Hygiene and Aging",
    category: "Daily Wellness",
    doctor: "Dr. Robert Lee",
    duration: "11:50",
    thumbnail: "https://picsum.photos/seed/sleep1/800/600",
    description: "Why your sleep patterns change and how to get better rest.",
    date: "January 2026"
  }
];

const WEBINARS: Webinar[] = [
  {
    id: "w1",
    title: "Monthly Q&A: Cardiology with Dr. Chen",
    doctor: "Dr. Sarah Chen",
    date: "May 15, 2026",
    time: "2:00 PM EST",
    description: "Bring your heart health questions to our monthly live session."
  },
  {
    id: "w2",
    title: "Navigating Medicare 2026 Updates",
    doctor: "Admin Maria Gomez",
    date: "May 22, 2026",
    time: "10:00 AM EST",
    description: "Everything you need to know about the latest policy changes."
  }
];

// --- Components ---

const VideoCard = React.forwardRef<HTMLDivElement, { video: VideoResource }>(({ video }, ref) => {
  return (
    <motion.div 
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group h-full flex flex-col"
    >
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
            <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-xl transform transition-transform group-hover:scale-110">
                <Play className="w-8 h-8 text-teal-700 fill-teal-700 ml-1" />
            </div>
        </div>
        <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-sm font-medium backdrop-blur-md">
          {video.duration}
        </div>
        <div className="absolute top-3 left-3 bg-teal-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          {video.category}
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight min-h-[3.5rem]">
          {video.title}
        </h3>
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {video.description}
        </p>
        
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                <User className="w-5 h-5 text-slate-400" />
            </div>
            <span className="text-sm font-medium text-slate-700">{video.doctor}</span>
          </div>
          <button className="text-teal-600 hover:text-teal-700 font-bold text-sm tracking-wide">
            WATCH NOW
          </button>
        </div>
      </div>
    </motion.div>
  );
});

VideoCard.displayName = "VideoCard";

const VideoCenter = () => {
  const [activeCategory, setActiveCategory] = useState("All Resources");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showRegSuccess, setShowRegSuccess] = useState<string | null>(null);

  const ITEMS_PER_PAGE = 6;

  const filteredVideos = useMemo(() => {
    return VIDEOS.filter(video => {
      const matchesCategory = activeCategory === "All Resources" || video.category === activeCategory;
      const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           video.doctor.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const paginatedVideos = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredVideos.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredVideos, currentPage]);

  const totalPages = Math.ceil(filteredVideos.length / ITEMS_PER_PAGE);

  const handleRegister = (id: string) => {
    setShowRegSuccess(id);
    setTimeout(() => setShowRegSuccess(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] font-sans">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=2000"
            alt="Medical Hero"
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FDFCFB] via-[#FDFCFB]/80 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-teal-700 font-bold tracking-widest text-sm uppercase mb-4 block">Education & Empowerment</span>
            <h1 className="text-5xl md:text-6xl font-serif font-semibold text-slate-900 leading-[1.1] mb-6">
                Health Videos & <br /> <span className="italic text-teal-800">Learn From Home</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
              Explore our library of specialist-led tutorials and live webinars designed to help you stay healthy, safe, and informed.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-teal-700 hover:bg-teal-800 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-lg shadow-teal-900/10 flex items-center gap-2">
                <Play className="w-5 h-5 fill-white" /> Start Watching
              </button>
              <button className="bg-white hover:border-slate-400 text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-bold text-lg transition-all">
                View Calendar
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Resource Hub */}
      <main className="container mx-auto px-6 py-16 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Controls Bar */}
          <div className="flex-1">
             <div className="relative mb-8">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
                <input 
                  type="text" 
                  placeholder="Search by topic or doctor (e.g. 'blood pressure')"
                  className="w-full bg-white border border-slate-200 rounded-2xl py-5 pl-14 pr-6 text-lg focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all shadow-sm"
                  value={searchQuery}
                  onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                  }}
                />
             </div>

             <div className="flex flex-wrap gap-3">
               {CATEGORIES.map(cat => (
                 <button
                   key={cat}
                   onClick={() => {
                       setActiveCategory(cat);
                       setCurrentPage(1);
                   }}
                   className={cn(
                     "px-6 py-3 rounded-full text-sm font-bold transition-all border",
                     activeCategory === cat 
                       ? "bg-slate-900 text-white border-slate-900 shadow-md transform scale-105" 
                       : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                   )}
                 >
                   {cat}
                 </button>
               ))}
             </div>
          </div>

          {/* Quick Stats/Webinar Box */}
          <div className="lg:w-80 space-y-6">
             <div className="bg-teal-50 border border-teal-100 rounded-2xl p-6">
                <div className="flex items-center gap-2 text-teal-800 font-bold mb-4">
                    <Video className="w-5 h-5" />
                    <span>Live Webinars This Week</span>
                </div>
                <div className="space-y-4">
                   {WEBINARS.map(web => (
                     <div key={web.id} className="bg-white/80 rounded-xl p-4 border border-teal-200/50">
                        <h4 className="font-bold text-slate-900 text-sm mb-1">{web.title}</h4>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                            <Clock className="w-3 h-3" /> {web.date} @ {web.time}
                        </div>
                        <button 
                          onClick={() => handleRegister(web.id)}
                          className={cn(
                            "w-full py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2",
                            showRegSuccess === web.id 
                              ? "bg-green-100 text-green-700" 
                              : "bg-teal-700 text-white hover:bg-teal-800"
                          )}
                        >
                          {showRegSuccess === web.id ? (
                            <>
                                <CheckCircle2 className="w-4 h-4" /> Registered
                            </>
                          ) : "Register for Session"}
                        </button>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[600px]">
          <AnimatePresence mode="popLayout">
            {paginatedVideos.map(video => (
              <VideoCard key={video.id} video={video} />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredVideos.length === 0 && (
          <div className="text-center py-24 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
             <Info className="w-12 h-12 text-slate-300 mx-auto mb-4" />
             <h3 className="text-xl font-bold text-slate-900">No matching resources found</h3>
             <p className="text-slate-500">Try adjusting your search or category filters.</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-16 flex items-center justify-center gap-4">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="p-3 rounded-full border border-slate-200 hover:border-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2">
                {[...Array(totalPages)].map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={cn(
                            "w-10 h-10 rounded-full text-sm font-bold transition-all",
                            currentPage === i + 1 
                                ? "bg-slate-900 text-white" 
                                : "text-slate-400 hover:text-slate-900"
                        )}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-3 rounded-full border border-slate-200 hover:border-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </main>

      {/* Newsletter / Caregiver Section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Support for Family Caregivers</h2>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                    Caring for a loved one is a journey. Join our community to receive monthly wellness guides, medical updates, and invites to caregiver-exclusive workshops.
                </p>
                <div className="flex gap-4 max-w-md">
                    <input 
                      type="email" 
                      placeholder="Enter your email" 
                      className="flex-1 bg-white/10 border border-white/20 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <button className="bg-teal-600 hover:bg-teal-500 px-8 py-4 rounded-xl font-bold transition-colors">
                        Join
                    </button>
                </div>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center">
                    <MessageSquare className="w-8 h-8 mx-auto mb-3 text-teal-400" />
                    <h4 className="font-bold mb-1">Expert Chat</h4>
                    <span className="text-xs text-slate-500">24/7 Assistance</span>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center">
                    <FileText className="w-8 h-8 mx-auto mb-3 text-teal-400" />
                    <h4 className="font-bold mb-1">Medical Docs</h4>
                    <span className="text-xs text-slate-500">Resource Library</span>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center">
                    <Phone className="w-8 h-8 mx-auto mb-3 text-teal-400" />
                    <h4 className="font-bold mb-1">Hotline</h4>
                    <span className="text-xs text-slate-500">Support Line</span>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center">
                    <Calendar className="w-8 h-8 mx-auto mb-3 text-teal-400" />
                    <h4 className="font-bold mb-1">Workshops</h4>
                    <span className="text-xs text-slate-500">In-person Events</span>
                </div>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FDFCFB] border-t border-slate-200 py-12">
        <div className="container mx-auto px-6 max-w-7xl">
           <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-teal-700 rounded-xl flex items-center justify-center">
                        <span className="text-white font-serif font-bold text-2xl">S</span>
                    </div>
                    <span className="text-2xl font-serif font-bold tracking-tight">SilverCare</span>
                </div>
                <nav className="flex gap-8 text-sm font-bold text-slate-500 uppercase tracking-widest">
                    <a href="#" className="hover:text-teal-700">Home</a>
                    <a href="#" className="hover:text-teal-700">Clinical Services</a>
                    <a href="#" className="hover:text-teal-700">Resources</a>
                    <a href="#" className="hover:text-teal-700">Contact</a>
                </nav>
           </div>
           
           <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-red-900">
                    <Phone className="w-8 h-8" />
                    <div>
                        <h4 className="font-bold text-lg">24/7 Emergency Medical Support</h4>
                        <p className="text-sm opacity-80">Immediate assistance for enrolled patients and their families.</p>
                    </div>
                </div>
                <span className="text-3xl font-bold text-red-600 tracking-tighter tabular-nums">1-800-SILVER-911</span>
           </div>
           
           <div className="mt-12 pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-xs">
                <p>&copy; 2026 SilverCare Medical Group. All rights reserved.</p>
                <div className="flex gap-4">
                    <a href="#" className="hover:underline">Privacy Policy</a>
                    <a href="#" className="hover:underline">Accessibility Statement</a>
                    <a href="#" className="hover:underline">Patient Rights</a>
                </div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default VideoCenter;
