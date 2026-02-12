"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle, MessageCircle, Star } from "lucide-react";
import { faqs } from "@/data/mockData";
import Layout from "@/components/layout/Layout";

const Sponsorship = () => {
  return (
    <Layout>
      <section className="bg-field-pattern py-20 md:py-28">
        <div className="container text-center">
          <Badge variant="outline" className="mb-4 border-secondary/50 text-secondary">Patrocínio</Badge>
          <h1 className="font-heading text-4xl uppercase md:text-5xl lg:text-6xl">
            Seja um <span className="text-gradient-yellow">Patrocinador</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Conecte sua marca ao esporte local e alcance milhares de pessoas apaixonadas por competição.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16">
        <div className="container">
          <div className="mx-auto max-w-lg">
            <Card className="overflow-hidden border-border/50">
              <div className="bg-gradient-to-br from-muted/30 to-secondary/5 p-8 md:p-10">
                <div className="mb-6 text-center">
                  <Badge className="mb-3 bg-secondary text-secondary-foreground">Plano Único</Badge>
                  <h2 className="font-heading text-3xl uppercase">Patrocínio por Evento</h2>
                </div>
                <div className="mb-8 text-center">
                  <p className="text-sm text-muted-foreground">Investimento</p>
                  <p className="font-heading text-5xl font-bold text-secondary">
                    R$ 500<span className="text-xl text-muted-foreground">,00</span>
                  </p>
                  <p className="text-sm text-muted-foreground">por evento</p>
                </div>
                <ul className="mb-8 space-y-3">
                  {[
                    "Logo em todos os conteúdos do evento",
                    "Inserção da marca nas entrevistas",
                    "Divulgação completa do estabelecimento",
                    "Patrocinador oficial do evento",
                    "Menção em stories e reels",
                    "Material fotográfico para uso próprio",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 shrink-0 text-muted-foreground" />
                      <span className="text-sm text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button size="lg" className="w-full font-heading text-lg uppercase tracking-wide">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Fechar Parceria Agora
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Chamada ao patrocínio */}
      <section className="bg-muted/20 py-16">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <Star className="mx-auto mb-4 h-10 w-10 text-secondary" />
            <h2 className="mb-4 font-heading text-3xl uppercase md:text-4xl">
              Sua marca no <span className="text-foreground">coração do esporte</span>
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Patrocinar o Na Hora do Jogo é mais do que marketing — é investir na comunidade, no esporte e no futuro dos jovens atletas de Sete Lagoas. Sua marca será lembrada como parte dessa transformação.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl uppercase md:text-4xl">
              Perguntas <span className="text-gradient-yellow">Frequentes</span>
            </h2>
          </div>
          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="rounded-lg border border-border/50 bg-card px-6">
                  <AccordionTrigger className="text-left font-medium hover:text-foreground">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA WhatsApp */}
      <section className="bg-field-pattern py-16">
        <div className="container text-center">
          <h2 className="mb-4 font-heading text-3xl uppercase md:text-4xl">
            Pronto para <span className="text-foreground">começar</span>?
          </h2>
          <p className="mb-8 text-muted-foreground">Entre em contato pelo WhatsApp e feche sua parceria agora mesmo.</p>
          <Button size="lg" className="font-heading text-lg uppercase tracking-wide">
            <MessageCircle className="mr-2 h-5 w-5" />
            Falar no WhatsApp
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Sponsorship;
