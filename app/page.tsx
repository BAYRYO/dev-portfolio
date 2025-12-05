"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { motion } from "motion/react";
import { ArrowRight, Code2, Layers, Terminal, Cpu } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 260,
        damping: 20,
      },
    },
  };

  return (
    <div className="flex flex-col gap-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-24 pb-12 md:pt-32 md:pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <FadeIn>
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              Disponible pour de nouveaux projets
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text text-transparent">
              Créateur d&apos;expériences <br className="hidden md:block" />
              web <span className="text-primary">modernes</span> et{" "}
              <span className="text-primary">intuitives</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Je transforme des idées complexes en interfaces élégantes et
              performantes. Spécialisé en React, Next.js et design system.
            </p>
          </FadeIn>

          <FadeIn
            delay={0.4}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Button
              size="lg"
              className="h-12 px-8 text-base rounded-full"
              asChild
            >
              <Link href="/projects">
                Voir mes projets <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-base rounded-full"
              asChild
            >
              <Link href="/blog">Lire le blog</Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="border-y border-border/40 bg-muted/30 py-12">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-sm font-medium text-muted-foreground mb-8 uppercase tracking-widest">
            Technologies maîtrisées
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 grayscale hover:grayscale-0 transition-all duration-300">
            {/* Placeholder icons - using Lucide for now, ideally use SVGs */}
            <div className="flex items-center gap-2">
              <Code2 className="h-8 w-8" />
              <span className="font-semibold text-lg text-foreground">
                React
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="h-8 w-8" />
              <span className="font-semibold text-lg text-foreground">
                Next.js
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Layers className="h-8 w-8" />
              <span className="font-semibold text-lg text-foreground">
                Tailwind
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Cpu className="h-8 w-8" />
              <span className="font-semibold text-lg text-foreground">
                TypeScript
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="max-w-5xl mx-auto px-6 w-full">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2 text-foreground">
              Projets Récents
            </h2>
            <p className="text-muted-foreground">
              Une sélection de mes meilleurs travaux.
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden md:inline-flex">
            <Link href="/projects">
              Tout voir <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Project Card 1 */}
          <motion.div variants={item}>
            <Card className="h-full overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors group">
              <div className="aspect-video bg-muted relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
                {/* Replace with actual image */}
                <div className="absolute inset-0 bg-primary/10 group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardHeader>
                <CardTitle>Portfolio V1</CardTitle>
                <CardDescription>Next.js, Tailwind CSS, Motion</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  La première version de mon portfolio personnel, mettant en
                  avant mes compétences et projets.
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                >
                  Voir le détail
                </Button>
              </CardFooter>
            </Card>
          </motion.div>

          {/* Project Card 2 */}
          <motion.div variants={item}>
            <Card className="h-full overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors group">
              <div className="aspect-video bg-muted relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
                <div className="absolute inset-0 bg-primary/10 group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardHeader>
                <CardTitle>E-commerce Dashboard</CardTitle>
                <CardDescription>React, Shadcn UI, Recharts</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  Un tableau de bord complet pour la gestion de produits et
                  l&apos;analyse des ventes.
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                >
                  Voir le détail
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </motion.div>

        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" asChild>
            <Link href="/projects">Voir tous les projets</Link>
          </Button>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="max-w-5xl mx-auto px-6 w-full">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2 text-foreground">
              Derniers Articles
            </h2>
            <p className="text-muted-foreground">
              Partage de connaissances et découvertes.
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden md:inline-flex">
            <Link href="/blog">
              Lire le blog <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Link key={i} href={`/blog`} className="group block">
              <article className="space-y-3">
                <div className="aspect-[4/3] rounded-lg bg-muted overflow-hidden border border-border/50">
                  <div className="w-full h-full bg-muted group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold tracking-tight group-hover:text-primary transition-colors">
                    Comment optimiser Next.js pour le SEO
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    Découvrez les meilleures pratiques pour référencer votre
                    application Next.js...
                  </p>
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <time dateTime="2024-01-01">12 Jan 2024</time>
                  <span className="mx-2">•</span>
                  <span>5 min de lecture</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
