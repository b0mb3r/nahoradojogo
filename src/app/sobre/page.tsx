"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Target, Heart, Users, Zap } from "lucide-react";
import Layout from "@/components/layout/Layout";

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-field-pattern py-20 md:py-28">
        <div className="container text-center">
          <Badge variant="outline" className="mb-4 border-muted-foreground/50 text-muted-foreground">Sobre o Projeto</Badge>
          <h1 className="font-heading text-4xl uppercase md:text-5xl lg:text-6xl">
            <span className="text-foreground">Na Hora</span> do Jogo
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Conheça a história, a missão e os valores que movem a maior plataforma de cobertura esportiva de Sete Lagoas e região.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <Accordion type="multiple" defaultValue={["apresentacao", "justificativa", "objetivos", "manifesto"]} className="space-y-4">
              <AccordionItem value="apresentacao" className="rounded-lg border border-border/50 bg-card px-6">
                <AccordionTrigger className="font-heading text-xl uppercase hover:text-foreground">
                  Apresentação
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <p className="mb-4">
                    O <strong className="text-foreground">Na Hora do Jogo</strong> é uma plataforma de cobertura esportiva digital focada em eventos e competições de Sete Lagoas e cidades da região metropolitana de Belo Horizonte.
                  </p>
                  <p>
                    Nascido da paixão pelo esporte e pela comunidade local, nosso projeto entrega conteúdo de qualidade profissional — entrevistas, fotos, vídeos, reels e stories — com um toque irreverente e autêntico que conecta pessoas e valoriza atletas.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="justificativa" className="rounded-lg border border-border/50 bg-card px-6">
                <AccordionTrigger className="font-heading text-xl uppercase hover:text-foreground">
                  Justificativa
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <Card className="mb-4 border-muted-foreground/30 bg-muted/20 p-4">
                    <p className="text-sm font-medium text-foreground">
                      "O esporte local merece a mesma atenção e qualidade que os grandes eventos recebem."
                    </p>
                  </Card>
                  <p className="mb-4">
                    O cenário esportivo de Sete Lagoas é rico e diversificado, mas carece de cobertura digital profissional. Muitos eventos passam despercebidos, atletas não recebem a visibilidade que merecem e patrocinadores não encontram plataformas eficientes para conectar suas marcas ao público esportivo.
                  </p>
                  <p>
                    O Na Hora do Jogo preenche essa lacuna, oferecendo impulsionamento digital, engajamento orgânico e uma ponte entre o espírito esportivo da comunidade e as marcas que querem fazer parte dessa história.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="objetivos" className="rounded-lg border border-border/50 bg-card px-6">
                <AccordionTrigger className="font-heading text-xl uppercase hover:text-foreground">
                  Objetivos
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { icon: Heart, title: "Acesso Gratuito", text: "Conteúdo esportivo de qualidade para todos, sem barreiras." },
                      { icon: Target, title: "Estimular a Prática", text: "Incentivar jovens e adultos a se envolverem com o esporte." },
                      { icon: Users, title: "Conectar Comunidades", text: "Unir pessoas através da paixão pelo esporte local." },
                      { icon: Zap, title: "Visibilidade Digital", text: "Dar alcance profissional a eventos que merecem atenção." },
                    ].map((item) => (
                      <Card key={item.title} className="border-border/50 p-4">
                        <item.icon className="mb-2 h-6 w-6 text-muted-foreground" />
                        <h4 className="font-heading text-sm font-bold uppercase">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.text}</p>
                      </Card>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="manifesto" className="rounded-lg border border-border/50 bg-card px-6">
                <AccordionTrigger className="font-heading text-xl uppercase hover:text-foreground">
                  Manifesto
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <Card className="border-secondary/30 bg-secondary/5 p-6">
                    <p className="text-lg font-medium italic text-foreground">
                      "Acreditamos que cada gol, cada ponto, cada chegada merece ser celebrada. O esporte transforma vidas, constrói caráter e une comunidades. O Na Hora do Jogo está aqui para garantir que nenhum momento seja perdido, que cada atleta seja reconhecido e que o esporte de Sete Lagoas brilhe para o mundo."
                    </p>
                  </Card>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
