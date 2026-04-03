"use client";
import React from "react";
import { LanguageProvider } from "@/i18n/LanguageContext";
import NavBar from "@/components/NavBar";
import Home from "@/components/Home";
import About from "@/components/About";
import AIExperience from "@/components/AIExperience";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

const Page = () => {
  return (
    <LanguageProvider>
      <NavBar />
      <Home />
      <About />
      <AIExperience />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <BackToTop />
    </LanguageProvider>
  );
};

export default Page;
