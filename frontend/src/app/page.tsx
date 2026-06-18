'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { Projects } from '../components/Projects';
import { Team } from '../components/Team';
import { Reviews } from '../components/Reviews';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import * as api from '../services/api';
import {
  HeroData,
  AboutData,
  ServiceData,
  ProjectData,
  TeamMemberData,
  ReviewData,
  FaqData,
  ContactInfoData,
  SettingsData,
} from '../types';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [hero, setHero] = useState<HeroData | null>(null);
  const [about, setAbout] = useState<AboutData | null>(null);
  const [services, setServices] = useState<ServiceData[]>([]);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [team, setTeam] = useState<TeamMemberData[]>([]);
  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [faqs, setFaqs] = useState<FaqData[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfoData | null>(null);
  const [settings, setSettings] = useState<SettingsData | null>(null);

  useEffect(() => {
    const fetchLandingData = async () => {
      try {
        setLoading(true);
        // Call endpoints in parallel
        const [
          heroRes,
          aboutRes,
          servicesRes,
          projectsRes,
          teamRes,
          reviewsRes,
          faqsRes,
          contactInfoRes,
          settingsRes,
        ] = await Promise.all([
          api.getPublicHero().catch((err) => { console.error('Hero fetch error:', err); return null; }),
          api.getPublicAbout().catch((err) => { console.error('About fetch error:', err); return null; }),
          api.getPublicServices().catch((err) => { console.error('Services fetch error:', err); return []; }),
          api.getPublicProjects().catch((err) => { console.error('Projects fetch error:', err); return []; }),
          api.getPublicTeam().catch((err) => { console.error('Team fetch error:', err); return []; }),
          api.getPublicReviews().catch((err) => { console.error('Reviews fetch error:', err); return []; }),
          api.getPublicFaqs().catch((err) => { console.error('FAQs fetch error:', err); return []; }),
          api.getPublicContactInfo().catch((err) => { console.error('ContactInfo fetch error:', err); return null; }),
          api.getPublicSettings().catch((err) => { console.error('Settings fetch error:', err); return null; }),
        ]);

        setHero(heroRes);
        setAbout(aboutRes);
        setServices(servicesRes);
        setProjects(projectsRes);
        setTeam(teamRes);
        setReviews(reviewsRes);
        setFaqs(faqsRes);
        setContactInfo(contactInfoRes);
        setSettings(settingsRes);
      } catch (error) {
        console.error('Error loading landing page data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLandingData();
  }, []);

  return (
    <>
      {/* Dynamic Header Navbar */}
      <Navbar logoText={settings?.logoText || 'APEX'} />

      {/* Main Page Layout Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero data={hero} loading={loading} />

        {/* About Section */}
        <About data={about} loading={loading} />

        {/* Services Section */}
        <Services services={services} loading={loading} />

        {/* Projects Showcase */}
        <Projects projects={projects} loading={loading} />

        {/* Team Members */}
        <Team team={team} loading={loading} />

        {/* Client Reviews Slider */}
        <Reviews reviews={reviews} loading={loading} />

        {/* FAQ Accordion */}
        <FAQ faqs={faqs} loading={loading} />

        {/* Contact Info and form */}
        <Contact info={contactInfo} loading={loading} />
      </main>

      {/* Global Footer component */}
      <Footer settings={settings} contactInfo={contactInfo} loading={loading} />
    </>
  );
}
