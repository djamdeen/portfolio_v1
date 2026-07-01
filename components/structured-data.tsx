"use client";

import { useEffect } from "react";

export default function StructuredData() {
  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Djamal ALIDOU MADOUGOU",
      jobTitle: "Developpeur Full Stack",
      description:
        "Developpeur passionne par la creation d'applications web efficaces, evolutives et intuitives.",
      image: "/facedemo.jpeg",
      email: "djamal.madougou@gmail.com",
      sameAs: [
        "https://github.com/djamdeen",
        "https://x.com/djamdeen",
        "https://www.linkedin.com/in/djamdeen/",
      ],
      knowsAbout: [
        "Developpement web",
        "Developpement Full Stack",
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "UI/UX",
        "Portfolio",
      ],
      hasOccupation: {
        "@type": "Occupation",
        name: "Developpeur Full Stack",
        description:
          "Creation d'applications web efficaces, evolutives et intuitives.",
        skills: [
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Node.js",
          "Tailwind CSS",
        ],
      },
    };

    try {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);

      return () => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      };
    } catch (error) {
      console.error("Erreur lors de l'ajout des donnees structurees :", error);
    }
  }, []);

  return null;
}
