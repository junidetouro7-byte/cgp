import FocusFive from './components/FocusFive';
import CoinMetricCard from './components/CoinMetricCard';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import PasswordGate from './components/PasswordGate';
import ImageModal from './components/ImageModal';

import AnimatedHeader from './components/AnimatedHeader';
import SplashScreen from './components/SplashScreen';

// import AnimatedMetricCard from './components/AnimatedMetricCard';
import BigFiveTimeline from './components/BigFiveTimeline';
// import ThreeScene from './components/ThreeScene';
// import WebGLBackground from './components/WebGLBackground';
import Particles from './components/Particles';
import Footer from './components/Footer';
import { 
  IndianRupee, 
  CreditCard, 
  Briefcase, 
  Users, 
  TrendingUp,
  Target,
  BarChart3,
  ExternalLink,
} from 'lucide-react';

function App() {
  // Password gate logic
  const [unlocked, setUnlocked] = useState(false);
  // Sequential reveal of Big 5 cards
  const [visibleCount, setVisibleCount] = useState(0);
  const [showSplash, setShowSplash] = useState(true);
  // Archives toggle for announcements
  const [showArchives, setShowArchives] = useState(false);
  
  // Image modal state
  const [modalState, setModalState] = useState({
    isOpen: false,
    imageUrl: '' as string | string[],
    title: ''
  });

  const openModal = (imageUrl: string | string[], title: string) => {
    setModalState({
      isOpen: true,
      imageUrl,
      title
    });
  };

  const closeModal = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  useEffect(() => {
    if (showSplash) return;

    AOS.init({
      duration: 900,
      delay: 120,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      offset: 90,
      anchorPlacement: 'top-bottom',
      once: true,
      mirror: false,
      throttleDelay: 50,
      debounceDelay: 50,
    });

    const handleResize = () => AOS.refresh();
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    // ensure first calculation after splash removal
    const rafId = window.requestAnimationFrame(() => AOS.refresh());

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [showSplash]);

  // Ensure AOS recalculates when content visibility changes
  useEffect(() => {
    if (!showSplash) AOS.refresh();
  }, [visibleCount, showSplash]);

  const big5Targets = [
    {
      title: 'Revenue',
      value: '₹401 Cr',
      target: '₹401 Cr',
      actual: '₹296 Cr',
      achieved: '74%',
      icon: IndianRupee,
      progress: 0,
      color: 'bg-blue-600',
      subtitle: 'Plan'
    },
    {
      title: 'Collection',
      value: '₹455 Cr',
      target: '₹455 Cr',
      actual: '₹311 Cr',
      achieved: '68%',
      icon: CreditCard,
      progress: 0,
      color: 'bg-green-600',
      subtitle: 'Plan'
    },
    {
      title: 'New Business',
      value: '₹120 Cr',
      target: '₹120 Cr',
      actual: '₹89 Cr',
      achieved: '74%',
      icon: Briefcase,
      progress: 0,
      color: 'bg-purple-600',
      subtitle: 'Plan'
    },
    {
      title: 'Human Capital',
      value: '20K nos',
      target: '20K nos',
      actual: '16986 nos',
      achieved: '85%',
      icon: Users,
      progress: 0,
      color: 'bg-orange-600',
      subtitle: 'Plan'
    },
    {
      title: 'ARR',
      value: '₹455 Cr',
      target: '₹455 Cr',
      actual: '₹453 Cr',
      achieved: '100%',
      icon: TrendingUp,
      progress: 0,
      color: 'bg-purple-600',
      subtitle: 'Plan'
    },
    {
      title: 'EBITDA',
      value: '4.50%',
      target: '4.50%',
      actual: '3%',
      achieved: '67%',
      icon: TrendingUp,
      progress: 0,
      color: 'bg-indigo-600',
      subtitle: 'Plan'
    }
  ];

  // const threeMetrics = big5Targets.map(target => ({
  //   title: target.title,
  //   value: target.value,
  //   progress: target.progress,
  //   color: target.color.replace('bg-', '#').replace('-600', '')
  // }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
    transition: { duration: 0.9 }
    }
  };

  useEffect(() => {
    setVisibleCount(0);
    const intervalId = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= big5Targets.length) {
          clearInterval(intervalId);
          return prev;
        }
        return prev + 1;
      });
    }, 700);
    return () => clearInterval(intervalId);
  }, [big5Targets.length]);

  return (
    unlocked ? (
      <div className="min-h-screen bg-white text-brand-dark relative overflow-hidden bg-hero">
        <SplashScreen show={showSplash} onFinish={() => setShowSplash(false)} />
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Particles
            particleColors={["#FFD700", "#FFF8DC", "#FFEC8B", "#FFFACD", "#F5DEB3", "#FFFFFF"]}
            particleCount={400}
            particleSpread={20}
            speed={0.1}
            particleBaseSize={80}
            // hover disabled since pointer events are off to keep UI clickable
            moveParticlesOnHover={true}
            alphaParticles={false}
            disableRotation={false}
            className="w-full h-full"
          />
        </div>
        {!showSplash && <AnimatedHeader />}
        <motion.main 
          variants={containerVariants}
          initial="hidden"
          animate={showSplash ? 'hidden' : 'visible'}
          className="relative max-w-7xl mx-auto px-6 py-12 z-10"
        >
          {/* Organization Overview */}
          <motion.div 
            variants={sectionVariants}
            className="mb-16"
            data-aos="fade-up"
            data-aos-delay="180"
            data-aos-duration="900"
            data-aos-easing="cubic-bezier(0.22, 1, 0.36, 1)"
          >
            <div className="bg-transparent rounded-3xl  p-8 ">
              <div className="flex items-center justify-between mb-8">
                <div className="w-full text-center md:text-left">
                  <motion.h2 
                    className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-500 via-[#ff8e0c] to-orange-500 bg-clip-text text-transparent text-center md:text-left"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    <span className="inline-flex items-center gap-2 justify-center md:justify-start">Organization Wide Pursuit
</span>
                  </motion.h2>
                  <motion.p 
                    className="text-brand-gray text-base md:text-xl"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    Strategic Business Performance Analytics
                  </motion.p>
              

                </div>
                <motion.div 
                  className="hidden md:flex bg-transparent p-6 rounded-2xl backdrop-blur-sm border border-neutral-200"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <span className="relative inline-flex items-center justify-center w-16 h-16">
                    <Target className="relative z-10 w-8 h-8 text-brand-gold" />
                    <motion.span
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-brand-gold/15 blur-md"
                      initial={{ opacity: 0.4 }}
                      animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.06, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                    />
                  </span>
                </motion.div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-6">
                  {/* Enhanced CoinMetricCard for Annual Run-Rate Billing Target */}
                  {/*
                  <motion.div
                    key="coin-metric"
                    className="flex items-center justify-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <CoinMetricCard
                      title="Annual Run-Rate Billing Target"
                      value="₹455 Cr"
                      subtitle="Plans & Projections"
                      iconType="coin"
                    />
                  </motion.div>
                  */}
                  {/* New container styled like collection target for Annual Run-Rate Billing Target */}
                  {/* Centered label above Annual Run-Rate Billing Target card */}
             
                  {/* Centered label above Collection Target card */}
                  <div className="flex justify-center">
                    <div className="px-2 py-0.5 rounded-full bg-orange-100 text-orange-600 text-xs font-semibold tracking-wide">Projected Annualized Billing Objective</div>
                  </div>
                  <motion.div
                    key="collection-metric"
                    className="bg-white rounded-2xl p-4 backdrop-blur-sm border border-neutral-200 flex items-center justify-between mb-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
             

                        <div className="flex flex-col justify-center">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-xs font-medium text-gray-700">Annual Run-Rate Billing Target</span>
                      </div>
                      <div className="text-2xl font-bold text-orange-500 mb-0.5">₹455 Cr</div>
                      <div className="text-xs text-gray-700">Plans & Projections</div>
                    </div>
                    <div className="flex items-center justify-center">
                      <img src="/target/target.png" alt="Money Bag" className="w-10 h-10 object-contain" />
                    </div>
                  </motion.div>
                    <motion.div
                    key="collection-metric"
                    className="bg-white rounded-2xl p-4 backdrop-blur-sm border border-neutral-200 flex items-center justify-between mb-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
             

                        <div className="flex flex-col justify-center">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-xs font-medium text-gray-700">Annual Run-Rate Billing Actual</span>
                      </div>
                      <div className="text-2xl font-bold text-orange-500 mb-0.5">₹453 Cr</div>
                      <div className="text-xs text-gray-700">Actuals & Achieved</div>
                    </div>
                    <div className="flex items-center justify-center">
   {/* Show percentage value instead of image */}
                      <span className="w-16 h-16 flex items-center justify-start pl-2 text-2xl font-bold text-orange-500">
                        {(() => {
                          const actual = 453;
                          const target = 455;
                          const percent = ((actual / target) * 100).toFixed(2);
                          return `${percent}%`;
                        })()}
                      </span>
                    </div>
                  </motion.div>
                  <div className="flex justify-center">
                    <div className="px-2 py-0.5 rounded-full bg-orange-100 text-orange-600 text-xs font-semibold tracking-wide">Anticipated Collection Objective</div>
                  </div>
                  <motion.div
                    key="annual-run-rate-metric"
                    className="bg-white rounded-2xl p-4 backdrop-blur-sm border border-neutral-200 flex items-center justify-between"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                
       <div className="flex flex-col justify-center">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-xs font-medium text-gray-700">Collection target</span>
                      </div>
                      <div className="text-2xl font-bold text-orange-500 mb-0.5">₹455 Cr</div>
                      <div className="text-xs text-gray-700">Plan & Estimation</div>
                    </div>
                    <div className="flex items-center justify-center">
                      <img src="/money-bag/moneybag.png" alt="Money Bag" className="w-10 h-10 object-contain" />
                    </div>

                  </motion.div>
                     <motion.div
                    key="annual-run-rate-metric"
                    className="bg-white rounded-2xl p-4 backdrop-blur-sm border border-neutral-200 flex items-center justify-between"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                
       <div className="flex flex-col justify-center">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-xs font-medium text-gray-700">Collection Actual</span>
                      </div>
                      <div className="text-2xl font-bold text-orange-500 mb-0.5">₹311 Cr</div>
                      <div className="text-xs text-gray-700">Actuals & Achieved</div>
                    </div>
                    <div className="flex items-center justify-center">
   {/* Show percentage value instead of image */}
                      <span className="w-10 h-10 flex items-center justify-center text-2xl font-bold text-orange-500">
                        {(() => {
                          const actual = 311;
                          const target = 455;
                          const percent = Math.round((actual / target) * 100);
                          return `${percent}%`;
                        })()}
                      </span>                   
                    </div>

                  </motion.div>
                  {/* Second metric card remains unchanged */}
              
                </div>
              </div>
            </div>
          </motion.div>
          {/* Organization Wide Pursuit */}
          <motion.div 
            variants={sectionVariants}
            className="mb-16"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="900"
            data-aos-easing="cubic-bezier(0.22, 1, 0.36, 1)"
          >
            {/* <div className="bg-white rounded-3xl border border-neutral-200 p-8 shadow-xl">
              <h2 className="text-2xl font-bold mb-4 text-orange-500 flex items-center gap-2">
                <Target className="w-7 h-7 text-orange-500" /> Organization Wide Pursuit
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[{
                  icon: DollarSign, label: 'Annual run rate billing target', actual: '--', target: '₹455 Cr', achieved: '--', color: 'bg-blue-600' },
                  { icon: CreditCard, label: 'Collection target', actual: '--', target: '₹455 Cr', achieved: '--', color: 'bg-green-600' }
                ].map((item, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 border border-neutral-200 shadow flex flex-col items-center">
                    <div className={`flex items-center gap-3 mb-4 w-full justify-center`}>
                      {React.createElement(item.icon, {
                        className: `w-8 h-8 ${item.color} text-white rounded-full p-1`,
                        style: { backgroundColor: 'inherit' }
                      })}
                      <span className="text-lg font-semibold text-gray-800">{item.label}</span>
                    </div>
                    <div className="w-full">
                      <div className="flex justify-between text-xs font-medium text-gray-500 mb-1">
                        <span className="w-1/3 text-center">Actual</span>
                        <span className="w-1/3 text-center">Target</span>
                        <span className="w-1/3 text-center">Achieved</span>
                      </div>
                      <div className="flex justify-between items-center text-xl font-bold">
                        <span className="w-1/3 text-center text-blue-600">{item.actual}</span>
                        <span className="w-1/3 text-center text-orange-500">{item.target}</span>
                        <span className="w-1/3 text-center text-green-600">{item.achieved}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-brand-gray mt-4">Actuals and % achieved will be presented here once handed over to the senior team.</p>
            </div> */}
          </motion.div>
       
          {/* Big 5 Strategic Targets */}
          <motion.div 
            variants={sectionVariants}
            className="mb-16"
            data-aos="fade-up"
            data-aos-delay="220"
            data-aos-duration="900"
            data-aos-easing="cubic-bezier(0.22, 1, 0.36, 1)"
          >
            <div className="text-center mb-12 relative">
              {/* Floating decorative orbs behind heading */}
              <motion.span
                aria-hidden
                className="absolute -top-6 left-1/3 block h-3 w-3 rounded-full bg-brand-green/70 blur-[1px]"
                animate={{ y: [0, -8, 0], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.span
                aria-hidden
                className="absolute -top-3 right-1/4 block h-2.5 w-2.5 rounded-full bg-brand-gold/60"
                animate={{ y: [0, -10, 0], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              />
              <motion.h2 
                className="text-4xl font-bold text-brand-gold mb-3 relative inline-block"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.span
                  className="bg-gradient-to-r from-orange-500 via-[#ff8e0c] to-orange-500 bg-clip-text text-transparent"
                  animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  style={{ backgroundSize: '200% 200%' }}
                >
                  Big 5 Targets
                </motion.span>
                {/* Animated underline */}
                <motion.span
                  aria-hidden
                  className="absolute -bottom-2 left-0 right-0 mx-auto h-[3px] w-40 bg-gradient-to-r from-transparent via-brand-gold to-transparent rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  style={{ transformOrigin: 'center' }}
                />
              </motion.h2>
              <motion.p 
                className="text-brand-gray text-base md:text-xl max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
              >
                Key performance indicators driving organizational success and sustainable growth
              </motion.p>
            </div>
            {/* Redesigned Big 5 Target Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
              {big5Targets.slice(0, visibleCount).map((target, index) => (
                <motion.div
                  key={target.title}
                  className="bg-white rounded-2xl p-6 border border-neutral-200 shadow flex flex-col items-center transition-colors duration-200 hover:bg-orange-50 active:bg-orange-100 cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="relative w-full mb-4 h-8">
                    <span className="absolute top-0 left-0">
                      {React.createElement(target.icon, {
                        className: "w-6 h-6 text-orange-500"
                      })}
                    </span>
                    <span className="absolute top-0 left-1/2 transform -translate-x-1/2">
                      <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-sm font-semibold tracking-wide">{target.title}</span>
                    </span>
                  </div>
                  <div className="w-full">
                    <div className="flex justify-between text-xs font-medium text-gray-500 mb-1">
                      <span className="w-1/3 text-center">Target</span>
                      <span className="w-1/3 text-center">Actual</span>
                      <span className="w-1/3 text-center">Achieved</span>
                    </div>
                    <div className="flex justify-between items-center text-xl font-bold">
                      <span className="w-1/3 text-center text-blue-600">{target.value}</span>
                      <span className="w-1/3 text-center text-orange-500">{target.actual}</span>
                      <span className="w-1/3 text-center text-green-600">{target.achieved}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          {/* Focus 5 Section */}
          <FocusFive />
          {/* Key Announcements Section */}
          {/* Key Announcements Section with click/tap interactivity */}
          {/* const [announcementsActive, setAnnouncementsActive] = useState(false); */}
          <motion.div 
            variants={sectionVariants}
            className="mb-16"
            data-aos="fade-up"
            data-aos-delay="260"
            data-aos-duration="900"
            data-aos-easing="cubic-bezier(0.22, 1, 0.36, 1)"
          >
            <div className="rounded-3xl p-8 shadow-xl bg-white">
              <h2 className="text-2xl font-bold mb-6 text-orange-500">Key Announcements</h2>
              
              {/* Main Announcements */}
              <motion.div
                className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 border border-orange-200 mb-6 cursor-pointer transition-all duration-200 hover:bg-orange-100"
                whileHover={{ scale: 1.02 }}
                onClick={() => openModal('/PropCareParampara.jpeg', 'PropCare Parampara')}
              >
                <div className="flex-1">
                  <span className="block text-gray-700">PropCare Parampara (An event to recognize the long timers of PropCare in corporate level – 7 yrs and above)</span>
                </div>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                  <ExternalLink className="w-6 h-6 text-orange-500" />
                </div>
              </motion.div>

              <motion.div
                className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 border border-orange-200 mb-6 cursor-pointer transition-all duration-200 hover:bg-orange-100"
                whileHover={{ scale: 1.02 }}
                onClick={() => openModal(['/image1.jpeg', '/image2.jpeg', '/image3.jpeg', '/image4.jpeg', '/image5.jpeg'], 'Learning & Development Initiative')}
              >
                <div className="flex-1">
                  <span className="block text-gray-700">Learning & Development team's initiative in client place for the month (Hygiene fest at 2 client places and No bin day)</span>
                </div>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                  <ExternalLink className="w-6 h-6 text-orange-500" />
                </div>
              </motion.div>

              <motion.div
                className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 border border-orange-200 mb-6 cursor-pointer transition-all duration-200 hover:bg-orange-100"
                whileHover={{ scale: 1.02 }}
                onClick={() => openModal('/Christmas.jpeg', 'Christmas Celebration')}
              >
                <div className="flex-1">
                  <span className="block text-gray-700">Christmas celebration</span>
                </div>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                  <ExternalLink className="w-6 h-6 text-orange-500" />
                </div>
              </motion.div>

              {/* Archives Button */}
              <motion.button
                onClick={() => setShowArchives(!showArchives)}
                className="mb-6 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors duration-200 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{showArchives ? '−' : '+'}</span>
                Archives
              </motion.button>

              {/* Archived Announcements */}
              {showArchives && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  <li
                    className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 transition-colors duration-200 cursor-pointer hover:bg-orange-100 list-none"
                    onClick={() => openModal('/update3/img1.jpeg', 'Corporate R&R and Planning Meeting')}
                  >
                    <div className="flex-1">
                      <span className="block text-gray-700">Corporate R&R and Planning Meeting - A successful gathering to celebrate achievements and plan for the future.</span>
                    </div>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                      <ExternalLink className="w-6 h-6 text-orange-500" />
                    </span>
                  </li>

                  <li
                    className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 transition-colors duration-200 cursor-pointer hover:bg-orange-100 list-none"
                    onClick={() => openModal('/update3/img2.jpeg', 'Trip to Hong Kong')}
                  >
                    <div className="flex-1">
                      <span className="block text-gray-700">Exciting trip to Hong Kong - Exploring new opportunities and strengthening international relationships.</span>
                    </div>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                      <ExternalLink className="w-6 h-6 text-orange-500" />
                    </span>
                  </li>

                  <li
                    className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 transition-colors duration-200 cursor-pointer hover:bg-orange-100 list-none"
                    onClick={() => window.open('https://www.linkedin.com/feed/update/urn:li:activity:7387464958634225664', '_blank')}
                  >
                    <div className="flex-1">
                      <span className="block text-gray-700"><strong className="text-orange-600">Apka Ghar Hamara Ghar</strong> – Project Reset Initiative</span>
                    </div>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                      <ExternalLink className="w-6 h-6 text-orange-500" />
                    </span>
                  </li>

                  <li
                    className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 transition-colors duration-200 cursor-pointer hover:bg-orange-100 list-none"
                    onClick={() => window.open('/image11.jpeg', '_blank')}
                  >
                    <div className="flex-1">
                      <span className="block text-gray-700">ABM 2025 wrapped up successfully, guided by the vision and leadership of our beloved MD, Mr. Arun MN.</span>
                    </div>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                      <ExternalLink className="w-6 h-6 text-orange-500" />
                    </span>
                  </li>

                  <li
                    className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 transition-colors duration-200 cursor-pointer hover:bg-orange-100 list-none"
                    onClick={() => window.open('https://www.linkedin.com/feed/update/urn:li:activity:7378713364727984128', '_blank')}
                  >
                    <div className="flex-1">
                      <span className="block text-gray-700">Signing an MOU with Indian based robotic equipment manufacturer – <strong className="text-orange-600">Peppermint</strong></span>
                    </div>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                      <ExternalLink className="w-6 h-6 text-orange-500" />
                    </span>
                  </li>

                  <li
                    className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 transition-colors duration-200 cursor-pointer hover:bg-orange-100 list-none"
                    onClick={() => window.open('https://www.linkedin.com/feed/update/urn:li:activity:7383757653107273728', '_blank')}
                  >
                    <div className="flex-1">
                      <span className="block text-gray-700">Boots on the ground by sales, operations and backend team</span>
                    </div>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                      <ExternalLink className="w-6 h-6 text-orange-500" />
                    </span>
                  </li>

                  <li
                    className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 transition-colors duration-200 cursor-pointer hover:bg-orange-100 list-none"
                    onClick={() => window.open('https://www.linkedin.com/feed/update/urn:li:activity:7378713364727984128', '_blank')}
                  >
                    <div className="flex-1">
                      <span className="block text-gray-700">Siva Sankar Reddy, Director promoted as Deputy Managing Director – Group Venture (DMD)</span>
                    </div>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                      <ExternalLink className="w-6 h-6 text-orange-500" />
                    </span>
                  </li>

                  <li
                    className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 transition-colors duration-200 cursor-pointer hover:bg-orange-100 list-none"
                    onClick={() => window.open('https://www.linkedin.com/feed/update/urn:li:activity:7383757653107273728', '_blank')}
                  >
                    <div className="flex-1">
                      <span className="block text-gray-700">Venkatraman, Sr EVP promoted as Chief Executive Officer (CEO)</span>
                    </div>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                      <ExternalLink className="w-6 h-6 text-orange-500" />
                    </span>
                  </li>

                  <li
                    className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 transition-colors duration-200 cursor-pointer hover:bg-orange-100 list-none"
                    onClick={() => window.open('#', '_blank')}
                  >
                    <div className="flex-1">
                      <span className="block text-gray-700">Formation of EHS department</span>
                    </div>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                      <ExternalLink className="w-6 h-6 text-orange-500" />
                    </span>
                  </li>

                  <li
                    className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 transition-colors duration-200 cursor-pointer hover:bg-orange-100 list-none"
                    onClick={() => window.open('#', '_blank')}
                  >
                    <div className="flex-1">
                      <span className="block text-gray-700">Formation of CoE department (Center of Excellence)</span>
                    </div>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                      <ExternalLink className="w-6 h-6 text-orange-500" />
                    </span>
                  </li>

                  <li
                    className="rounded-xl p-4 shadow flex items-center gap-4 bg-orange-50 transition-colors duration-200 cursor-pointer hover:bg-orange-100 list-none"
                    onClick={() => window.open('/HR_NEWSLETTER.pdf', '_blank')}
                  >
                    <div className="flex-1">
                      <span className="block text-gray-700"><strong className="text-orange-600">HR Newsletter</strong> (PDF)</span>
                    </div>
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-orange-200 transition-colors">
                      <ExternalLink className="w-6 h-6 text-orange-500" />
                    </span>
                  </li>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Diwali Banner */}
          {/*
          <motion.div
            variants={sectionVariants}
            className="mb-16 overflow-hidden relative bg-orange-500 py-6 w-screen -mx-6 flex items-center"
            style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)', width: '100vw' }}
            data-aos="fade-up"
            data-aos-delay="280"
            data-aos-duration="900"
            data-aos-easing="cubic-bezier(0.22, 1, 0.36, 1)"
          >
            <div className="flex whitespace-nowrap animate-scroll-x">
              {[...Array(4)].map((_, i) => (
                <span key={i} className="inline-block text-white text-2xl font-semibold px-8">
                  🪔 Happy Diwali! May the festival of lights bring joy, prosperity, and happiness to all! 🪔
                </span>
              ))}
            </div>
            <style>{`
              @keyframes scrollX {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .animate-scroll-x {
                animation: scrollX 30s linear infinite;
                min-width: 200%;
              }
            `}</style>
          </motion.div>
          */}
        </motion.main>
        {!showSplash && <Footer />}
        
        {/* Image Modal */}
        <ImageModal
          isOpen={modalState.isOpen}
          onClose={closeModal}
          imageUrl={modalState.imageUrl}
          title={modalState.title}
        />
      </div>
    ) : (
      <PasswordGate onUnlock={() => setUnlocked(true)} />
    )
  );
}
export default App;
