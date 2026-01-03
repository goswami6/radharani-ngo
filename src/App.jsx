import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layout Components
import TopBanner from './client/components/TopBanner';
import Header from './client/components/Header';
import Footer from './client/components/Footer';

// Page Components
import HomePage from './client/pages/HomePage';
import AboutPage from './client/pages/AboutPage';
import TeamPage from './client/pages/TeamPage';
import AchievementPage from './client/pages/AchievementPage';
import CertificationPage from './client/pages/CertificationPage';
import BlogPage from './client/pages/BlogPage';
import GalleryPage from './client/pages/GalleryPage';
import ProjectsPage from './client/pages/ProjectsPage';
import ContactPage from './client/pages/ContactPage';
import DonationPage from './client/pages/DonationPage';
import ScrollToTop from './client/components/ScrollToTop';

const App = () => {
  return (
    <>
      {/* These stay on every page */}
      <TopBanner />
      <Header />
      <ScrollToTop />

      <main className="min-h-screen">
        <Routes>
          {/* Home Route */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/achievements" element={<AchievementPage />} />
          <Route path="/certifications" element={<CertificationPage />} />
          <Route path='/gallery' element={<GalleryPage />} />
          <Route path='/blogs' element={<BlogPage />} />
          <Route path='/projects' element={<ProjectsPage />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path="/donation" element={<DonationPage />} />
          
          {/* 404 - Not Found */}
          <Route 
            path="*" 
            element={
              <div className="py-40 text-center bg-[#FCFAF7]">
                <h2 className="font-serif text-4xl text-[#800000] mb-4">404</h2>
                <p className="text-slate-500 uppercase tracking-widest text-xs font-bold">
                  Sacred Page Not Found
                </p>
              </div>
            } 
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
};

export default App;