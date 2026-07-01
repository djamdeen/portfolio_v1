import Link from "next/link";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextShimmer } from "@/components/ui/text-shimmer";
import { Typewriter } from "@/components/ui/typewriter";
import { TimeCounter } from "@/components/time-counter";

import { ProjectListItem } from "@/components/project-list-item";
import { AchievementItem } from "@/components/achievement-item";
import { Dock } from "@/components/dock";
import { SkillsDraggable } from "@/components/skills-draggable";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  FadeInText,
  SlideUp,
  SlideInLeft,
  SlideInRight,
} from "@/components/scroll-animation";

export default function Page() {
  return (
    <main className="min-h-dvh bg-grid pb-32 pt-6 dark:bg-neutral-950">
      <FadeInText>
        <nav className="mx-auto mb-4 flex w-full max-w-xl items-center justify-between px-4 md:px-6 lg:px-8 text-xs text-neutral-600 dark:text-neutral-300">
          <Link
            href="#"
            className="font-semibold text-neutral-900 dark:text-neutral-50"
          >
            djamdeen.
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href="#projects"
              className="hover:text-neutral-900 dark:hover:text-neutral-50 text-xs sm:text-xs"
            >
              projets
            </a>
            <a
              href="#interests"
              className="hover:text-neutral-900 dark:hover:text-neutral-50 text-xs sm:text-xs"
            >
              soft skills
            </a>
            <ThemeToggle />
          </div>
        </nav>
      </FadeInText>

      <div className="mx-auto max-w-xl px-4 md:px-6 lg:px-8">
        <article
          aria-label="Portfolio"
          className="relative rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950"
        >
          <div className="p-4 md:p-6 lg:p-6">
            <SlideUp>
              <header id="about" className="space-y-2 section-lines p-4">
                <FadeInText delay={0.1}>
                  <div className="flex items-center justify-between">
                    <TextShimmer
                      as="p"
                      className="text-xs"
                      duration={2.2}
                      spread={1.2}
                    >
                      bonjour, je suis
                    </TextShimmer>
                    <TimeCounter className="text-xs text-neutral-500 dark:text-neutral-400 font-mono" />
                  </div>
                </FadeInText>
                <SlideInLeft delay={0.2}>
                  <div className="flex items-center gap-3">
                    <div className="h-16 w-16 ring-2 ring-neutral-200 dark:ring-neutral-900 rounded-full overflow-hidden">
                      <img
                        src="/facedemo.jpeg"
                        alt="Djamal ALIDOU MADOUGOU"
                        className="h-full w-full object-cover scale-115 -translate-x-0.5"
                      />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-medium tracking-tight text-neutral-900 dark:text-neutral-50">
                      Djamal ALIDOU MADOUGOU
                    </h1>
                  </div>
                </SlideInLeft>
                <FadeInText delay={0.3}>
                  <div className="flex flex-wrap items-center mt-3 gap-2 sm:gap-4 text-xs text-neutral-600 dark:text-neutral-300">
                    <span>developpeur</span>
                    <span className="hidden sm:inline">{"||"}</span>
                    <span className="max-w-[38ch]">
                      <Typewriter
                        text={[
                          "Developpeur Full Stack Junior",
                          "Entrepreneur",
                          "Freelancer",
                          "Visionnaire",
                        ]}
                        speed={90}
                        waitTime={2000}
                        deleteSpeed={80}
                        className="text-neutral-600 dark:text-neutral-300"
                        cursorChar="|"
                        showCursor={true}
                      />
                      {" basé au Bénin."}
                    </span>
                  </div>
                </FadeInText>
                <SlideInRight delay={0.4}>
                  <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-4">
                    <Button
                      size="sm"
                      asChild
                      className="h-6 w-20 rounded-sm bg-neutral-900 px-4 text-white shadow-sm hover:bg-neutral-900/90 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
                    >
                      <a
                        href="/CV_DJAMAL_ALIDOU_MADOUGOU.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Voir le CV"
                        download="CV_DJAMAL_ALIDOU_MADOUGOU.pdf"
                      >
                        CV
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      asChild
                      className="h-6 w-6 rounded-sm border border-neutral-200 p-0 text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      <a
                        href="mailto:djamal.madougou@gmail.com"
                        aria-label="Envoyer un email"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      asChild
                      className="h-6 w-6 rounded-sm border border-neutral-200 p-0 text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      <a
                        href="https://x.com/djamdeen"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Ouvrir Twitter"
                      >
                        <Twitter className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      asChild
                      className="h-6 w-6 rounded-sm border border-neutral-200 p-0 text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      <a
                        href="https://github.com/djamdeen"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Ouvrir GitHub"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      asChild
                      className="h-6 w-6 rounded-sm border border-neutral-200 p-0 text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      <a
                        href="https://www.linkedin.com/in/djamdeen/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Ouvrir LinkedIn"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </SlideInRight>
              </header>
            </SlideUp>

            <FadeInText delay={0.5}>
              <section className="mt-4 m-2 justify-center items-center text-[13px] leading-6 text-neutral-600 dark:text-neutral-300">
                <p>
                  Je construis des produits avec une vision entrepreneuriale :
                  partir d'un probleme concret, imaginer une solution utile et
                  la pousser jusqu'a un impact reel. {" "}
                  <span className="rounded bg-yellow-200 px-1.5 py-0.5 text-[12px] font-medium text-neutral-900">
                    J'aime explorer de nouvelles idees, reperer les
                    opportunites et transformer une intuition en experience web
                    claire.
                  </span>{" "}
                  Mon approche melange curiosite technique, sens du produit et
                  envie de creer des outils qui servent vraiment.
                </p>
              </section>
            </FadeInText>

            <SlideUp delay={0.2}>
              <section id="projects" className="mt-8 section-lines p-4">
                <FadeInText delay={0.1}>
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
                    Projets.
                  </h3>
                </FadeInText>
                <div className="space-y-2">
                  <SlideInLeft delay={0.1}>
                    <ProjectListItem
                      title="DD Tools"
                      links={[
                        {
                          label: "apercu en ligne ->",
                          href: "https://dd-tools-five.vercel.app",  
                        },
                        {
                          label: "github ->",
                          href: "https://github.com/djamdeen/dd_tools",
                        },
                      ]}
                      bullets={[
                        "Plateforme gratuite et open source qui regroupe des outils utiles du quotidien, sans inscription.",
                        "Inclut notamment un generateur de mots de passe, QR Code, UUID, compresseur/redimensionneur d'images, fusion PDF, chronometre et convertisseurs.",
                        "Traitement local dans le navigateur quand c'est possible, avec proxy serveur pour le convertisseur de devises.",
                      ]}
                      tags={["Next.js", "React", "TypeScript", "Tailwind CSS"]}
                    />
                  </SlideInLeft>
                  <SlideInRight delay={0.1}>
                    <ProjectListItem
                      title="Open Shorter"
                      links={[
                        {
                          label: "apercu en ligne ->",
                          href: "https://open-shorter.vercel.app",
                        },
                        {
                          label: "github ->",
                          href: "https://github.com/djamdeen/open_shorter",
                        },
                      ]}
                      bullets={[
                        "Raccourcisseur de liens gratuit et open source avec validation d'URL et alias personnalise optionnel.",
                        "Redirection instantanee via slug, compteur de clics et page de statistiques dediee pour chaque lien.",
                        "Historique local des derniers liens crees et stockage des donnees avec Supabase/PostgreSQL.",
                      ]}
                      tags={["Next.js", "TypeScript", "Tailwind CSS", "Supabase"]}
                    />
                  </SlideInRight>
                  <SlideInLeft delay={0.2}>
                    <ProjectListItem
                      title="Open Note"
                      links={[
                        {
                          label: "apercu en ligne ->",
                          href: "https://open-note-olive.vercel.app",
                        },
                        {
                          label: "github ->",
                          href: "https://github.com/djamdeen/open_note",
                        },
                      ]}
                      bullets={[
                        "Bloc-notes en ligne gratuit, open source et minimaliste, accessible directement depuis le navigateur.",
                        "Creation, edition, suppression, recherche, notes epinglees, tri par date et sauvegarde automatique en localStorage.",
                        "Edition Markdown, mode lecture sans distraction, export Markdown/texte brut et interface responsive.",
                      ]}
                      tags={[
                        "Next.js",
                        "TypeScript",
                        "React Markdown",
                        "CSS Modules",
                      ]}
                    />
                  </SlideInLeft>
                </div>
                <FadeInText delay={0.2}>
                  <div className="mt-3 flex justify-center">
                    <a
                      href="https://github.com/djamdeen"
                      className="inline-flex items-center gap-1 rounded-sm border border-neutral-200 px-3 py-1.5 text-sm text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      Voir tous les projets {"->"}
                    </a>
                  </div>
                </FadeInText>
              </section>
            </SlideUp>
<SlideUp delay={0.3}>
              <section className="mt-5 section-lines p-4">
                <SkillsDraggable />
              </section>
            </SlideUp>

            <SlideUp delay={0.3}>
              <section className="mt-8 section-lines p-4">
                <FadeInText delay={0.1}>
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
                    Formation.
                  </h3>
                </FadeInText>
                <ul className="space-y-2">
                  <SlideInLeft delay={0.1}>
                    <li>
                      <AchievementItem
                        title="Institut de Formation et de Recherche en Informatique (IFRI)"
                        date="2024"
                        description="Licence en Génie Logiciel — 2ᵉ année (en cours)"
                      />
                    </li>
                  </SlideInLeft>
                  <SlideInRight delay={0.1}>
                    <li>
                      <AchievementItem
                        title="Collège Classique et Moderne Robert Djidonou"
                        date="2017 - 2024"
                        description="Collège et Baccalauréat Série C"
                      />
                    </li>
                  </SlideInRight>
                </ul>
              </section>
            </SlideUp>
            <SlideUp delay={0.3}>
              <section id="interests" className="mt-8 section-lines p-4">
                <FadeInText delay={0.1}>
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
                    Centres d'interet & Soft Skills.
                  </h3>
                </FadeInText>
                <ul className="space-y-2">
                  <SlideInLeft delay={0.1}>
                    <li>
                      <AchievementItem
                        title="Football"
                        date="FC Barcelone"
                        description="Grand fan du FC Barcelone, avec un vrai attachement au jeu collectif, a la vision et a la culture de progression du club."
                      />
                    </li>
                  </SlideInLeft>
                  <SlideInRight delay={0.1}>
                    <li>
                      <AchievementItem
                        title="Travail collaboratif"
                        date="Equipe"
                        description="Prefere le travail d'equipe a la resolution solo, parce que les meilleurs produits naissent souvent de regards complementaires."
                      />
                    </li>
                  </SlideInRight>
                  <SlideInLeft delay={0.1}>
                    <li>
                      <AchievementItem
                        title="Esprit visionnaire"
                        date="Idees"
                        description="Toujours en quete de nouvelles idees et d'opportunites a explorer, avec l'envie de voir plus loin que la solution immediate."
                      />
                    </li>
                  </SlideInLeft>
                  <SlideInRight delay={0.1}>
                    <li>
                      <AchievementItem
                        title="Esprit entrepreneurial"
                        date="Impact"
                        description="Construit des produits a impact reel, en gardant le besoin utilisateur et la valeur concrete au centre des decisions."
                      />
                    </li>
                  </SlideInRight>
                </ul>
              </section>
            </SlideUp>

            <SlideUp delay={0.3}>
              <section className="mt-8 text-center section-lines p-6">
                <FadeInText delay={0.1}>
                  <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                    {"Travaillons ensemble."}
                  </h2>
                </FadeInText>
                <FadeInText delay={0.1}>
                  <p className="mx-auto mt-2 max-w-xl text-xs text-neutral-500 dark:text-neutral-400">
                    {
                      "Je suis ouvert aux nouvelles opportunites et aux projets ambitieux. Si vous avez une idee, un besoin technique ou simplement envie d'echanger, contactez-moi."
                    }
                  </p>
                </FadeInText>

                <SlideInLeft delay={0.1}>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                    <Button
                      size="sm"
                      asChild
                      className="h-9 rounded-md bg-neutral-900 px-4 text-white shadow-sm hover:bg-neutral-900/90 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
                    >
                      <a
                        href="mailto:djamal.madougou@gmail.com"
                        aria-label="Me contacter par email"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <span>Me contacter</span>
                        </span>
                      </a>
                    </Button>
                  </div>
                </SlideInLeft>

                <SlideInRight delay={0.1}>
                  <div className="mt-4 flex items-center justify-center gap-2 sm:gap-4 text-neutral-600 dark:text-neutral-300">
                    <a
                      href="https://x.com/djamdeen"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Twitter"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900"
                    >
                      <Twitter className="h-4 w-4" />
                    </a>
                    <a
                      href="https://github.com/djamdeen"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/djamdeen/"
                      aria-label="Ouvrir LinkedIn"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </div>
                </SlideInRight>

                <FadeInText delay={0.1}>
                  <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
                    Actuellement disponible pour des missions freelance , des stages et des
                    opportunites a temps plein
                  </p>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    Temps de reponse : generalement sous 24 heures
                  </p>
                </FadeInText>
              </section>
            </SlideUp>
          </div>
        </article>
        <div className="mt-8 flex justify-center rounded-xl py-2  border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950 ">
          <div className="section-lines p-4 text-center">
            <p className="text-sm font-semibold italic leading-relaxed text-violet-700 dark:text-violet-300">
              "Les gens assez fous pour croire qu'ils peuvent changer le monde
              sont ceux qui y arrivent."
            </p>
            <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-600 dark:text-neutral-400">
              Steve Jobs
            </p>
          </div>
        </div>{" "}
      </div>

      <Dock />
    </main>
  );
}



