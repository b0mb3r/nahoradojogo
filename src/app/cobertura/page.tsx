"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { coverageFormats, coverageSteps } from "@/data/mockData";
import Layout from "@/components/layout/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const Coverage = () => {
  return (
    <Layout>
      <section className="bg-field-pattern py-20 md:py-28">
        <div className="container text-center">
          <Badge variant="outline" className="mb-4 border-muted-foreground/50 text-muted-foreground">Cobertura & Conteúdo</Badge>
          <h1 className="font-heading text-4xl uppercase md:text-5xl lg:text-6xl">
            Cobertura <span className="text-foreground">Completa</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Do pré ao pós-evento, entregamos conteúdo profissional que engaja, informa e valoriza cada momento.
          </p>
        </div>
      </section>

      {/* Formats grid */}
      <section className="py-16">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl uppercase md:text-4xl">
              Formatos de <span className="text-gradient-yellow">Entrega</span>
            </h2>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {coverageFormats.map((format, i) => (
              <motion.div
                key={format.phase}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="h-full border-border/50 p-6 card-hover">
                  <format.icon className="mb-4 h-10 w-10 text-muted-foreground" />
                  <h3 className="mb-4 font-heading text-xl uppercase">{format.phase}</h3>
                  <ul className="space-y-2">
                    {format.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Exemplos de entrega */}
      <section className="bg-muted/20 py-16">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl uppercase md:text-4xl">
              Exemplos de <span className="text-foreground">Conteúdo</span>
            </h2>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
            {["Reels", "Entrevistas", "Cards de Resultado", "Highlights"].map((label) => (
              <div
                key={label}
                className="flex aspect-square items-center justify-center rounded-lg border border-border/50 bg-card text-center"
              >
                <div>
                  <div className="mx-auto mb-2 h-12 w-12 rounded-full bg-muted" />
                  <p className="text-sm font-medium text-muted-foreground">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="py-16">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl uppercase md:text-4xl">
              Como <span className="text-gradient-yellow">Funciona</span>
            </h2>
          </div>
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coverageSteps.map((s, i) => (
              <motion.div
                key={s.step}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="border-border/50 p-6 text-center card-hover">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-foreground font-heading text-xl font-bold text-background">
                    {s.step}
                  </div>
                  <h3 className="mb-2 font-heading text-lg uppercase">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Coverage;
