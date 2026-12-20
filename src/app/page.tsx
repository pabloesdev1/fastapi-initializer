"use client";
// import Image from "next/image";
// import styles from "./page.module.css";
import { useEffect } from "react";
import HeaderSection from "./components/sections/header";
import ProjectDataSection from "./components/sections/project-data";
import { FastAPIProjectProvider, useFastAPIProjectContext } from "./contexts/project";
import FilesSwaggerDocSection from "./components/sections/files-swagger-doc";
import DependenciesSection from "./components/sections/dependencies";
import AITest from "./components/ai-assistant/ai-test";
import TutorialCard from "./components/tutorial-card";


export default function Home() {
  useEffect(() => {
    const handleKeyDown = (event: any) => {
      if ((event.ctrlKey || event.metaKey) && (event.code === 'Space')) {
        event.preventDefault();
        alert('CTRL+Space Pressed');
      } else if ((event.ctrlKey || event.metaKey) && (event.code === 'Enter' || event.code === 'NumpadEnter')) {
        event.preventDefault();
        alert('CTRL+Enter Pressed');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <main>
      <FastAPIProjectProvider>
        <div className="row">
          <HeaderSection />
        </div>

        <div className="row">
  <div className="col-12">
    <TutorialCard />
  </div>
</div>

        <div className="row" style={{marginTop: 30}}>
          {/* Left Section */}
          <div className="col-sm-12 col-md-5 col-lg-5"  style={{paddingRight:40}}>
            <ProjectDataSection />
          </div>

          {/* Right Section */}
          <div className="col-sm-12 col-md-7 col-lg-7" style={{paddingLeft:20}}>
            <DependenciesSection />
            <FilesSwaggerDocSection />
          </div>
        </div>

      </FastAPIProjectProvider>




      
      

      {/*
      <AITest />
      */}
   
    </main>
  );
}
