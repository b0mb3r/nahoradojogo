"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, Star, Quote, CheckCircle, ArrowRight, Heart } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { kpis, objectives, deliverables, testimonials, sponsorLogos } from "@/data/mockData";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/hero-field.jpg"
            alt="Campo iluminado"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background" />
          <div className="absolute inset-0 bg-field-pattern" />
        </div>
        <div className="container relative z-10 flex min-h-[85vh] flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex justify-center gap-2">
              <Badge variant="outline" className="border-muted-foreground/50 text-muted-foreground">
                Sete Lagoas e Região
              </Badge>
              <Badge variant="outline" className="border-secondary/50 text-secondary">
                Cobertura Completa
              </Badge>
            </div>
            <h1 className="font-heading text-4xl font-bold uppercase leading-tight tracking-tight md:text-6xl lg:text-7xl">
              <span className="text-foreground">Na Hora</span>{" "}
              <span className="text-muted-foreground">do Jogo</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">
              Conectando pessoas, cobrindo eventos esportivos e impulsionando o esporte em Sete Lagoas e região com energia e paixão.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button size="lg" className="font-heading uppercase tracking-wide" asChild>
                <Link href="/eventos">
                  <Trophy className="mr-2 h-5 w-5" />
                  Ver Eventos
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-secondary text-secondary font-heading uppercase tracking-wide hover:bg-secondary hover:text-secondary-foreground"
                asChild
              >
                <Link href="/patrocinio">
                  <Star className="mr-2 h-5 w-5" />
                  Seja Patrocinador
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* KPIs */}
          <div className="mt-16 grid w-full max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
            {kpis.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
              >
                <Card className="border-border/50 bg-card/60 p-4 text-center backdrop-blur-sm card-hover">
                  <kpi.icon className="mx-auto mb-2 h-6 w-6 text-muted-foreground" />
                  <p className="font-heading text-2xl font-bold text-foreground">{kpi.value}</p>
                  <p className="text-xs text-muted-foreground">{kpi.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Por que existe */}
      <section className="bg-field-pattern py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4 border-muted-foreground/50 text-muted-foreground">Por que existimos?</Badge>
            <h2 className="mb-6 font-heading text-3xl uppercase md:text-4xl">
              Impulsionando o esporte <span className="text-foreground">local</span>
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              O esporte local precisa de visibilidade. O <strong className="text-foreground">Na Hora do Jogo</strong> nasceu para dar voz a atletas, ligar comunidades e transformar eventos esportivos em experiências memoráveis. Através do impulsionamento digital e do engajamento genuíno, levamos o espírito esportivo para todos.
            </p>
          </div>
        </div>
      </section>

      {/* Objetivos */}
      <section className="py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <Badge variant="outline" className="mb-4 border-secondary/50 text-secondary">Nossos Objetivos</Badge>
            <h2 className="font-heading text-3xl uppercase md:text-4xl">
              O que queremos <span className="text-gradient-yellow">alcançar</span>
            </h2>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
            {objectives.map((obj, i) => (
              <motion.div
                key={obj.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="border-border/50 p-6 card-hover">
                  <obj.icon className="mb-4 h-10 w-10 text-muted-foreground" />
                  <h3 className="mb-2 font-heading text-xl uppercase">{obj.title}</h3>
                  <p className="text-sm text-muted-foreground">{obj.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* O que entregamos */}
      <section className="bg-muted/20 py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <Badge variant="outline" className="mb-4 border-muted-foreground/50 text-muted-foreground">Entregas</Badge>
            <h2 className="font-heading text-3xl uppercase md:text-4xl">
              O que <span className="text-foreground">entregamos</span>
            </h2>
          </div>
          <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="h-full border-border/50 p-6 card-hover">
                  <item.icon className="mb-4 h-8 w-8 text-secondary" />
                  <h3 className="mb-2 font-heading text-lg uppercase">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Patrocínio em destaque */}
      <section className="py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <Card className="overflow-hidden border-border/50">
              <div className="bg-gradient-to-br from-muted/30 to-secondary/5 p-8 md:p-12">
                <Badge className="mb-4 bg-foreground text-background">Destaque</Badge>
                <h2 className="mb-2 font-heading text-3xl uppercase md:text-4xl">
                  Patrocínio por Evento
                </h2>
                <p className="mb-6 text-muted-foreground">Evento desportivo completo com cobertura total</p>
                <ul className="mb-8 space-y-3">
                  {[
                    "Logo em todos os conteúdos",
                    "Marca nas entrevistas",
                    "Divulgação do estabelecimento",
                    "Patrocinador oficial do evento",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-foreground">
                      <CheckCircle className="h-5 w-5 shrink-0 text-muted-foreground" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">A partir de</p>
                    <p className="font-heading text-4xl font-bold text-secondary">
                      R$ 500<span className="text-lg text-muted-foreground">,00</span>
                    </p>
                    <p className="text-sm text-muted-foreground">por evento</p>
                  </div>
                  <Button size="lg" className="font-heading uppercase tracking-wide" asChild>
                    <Link href="/patrocinio">
                      Fechar Parceria Agora
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Impacto social */}
      <section className="bg-field-pattern py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <Heart className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
            <h2 className="mb-6 font-heading text-3xl uppercase md:text-4xl">
              Impacto <span className="text-foreground">Social</span>
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Acreditamos que o esporte transforma vidas. Em comunidades carentes de Sete Lagoas e região, levamos cobertura, visibilidade e incentivo para que jovens encontrem no esporte um caminho de saúde, disciplina e oportunidades. Cada evento coberto é uma semente plantada para um futuro melhor.
            </p>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl uppercase md:text-4xl">
              O que <span className="text-gradient-yellow">dizem</span> sobre nós
            </h2>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="h-full border-border/50 p-6 card-hover">
                  <Quote className="mb-3 h-6 w-6 text-muted-foreground/50" />
                  <p className="mb-4 text-sm italic text-muted-foreground">"{t.text}"</p>
                  <div>
                    <p className="font-heading text-sm font-bold uppercase">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Patrocinadores */}
      <section className="border-t border-border py-12">
        <div className="container">
          <p className="mb-8 text-center font-heading text-sm uppercase tracking-widest text-muted-foreground">
            Nossos Patrocinadores
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {sponsorLogos.map((name) => (
              <div
                key={name}
                className="flex h-16 w-36 items-center justify-center rounded-lg border border-border/50 bg-muted/30 text-sm text-muted-foreground"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
