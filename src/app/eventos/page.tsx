"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, MapPin, Trophy, Clock, Users } from "lucide-react";
import { events } from "@/data/mockData";
import Layout from "@/components/layout/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const Events = () => {
  const [modality, setModality] = useState("all");
  const [city, setCity] = useState("all");

  const modalities = [...new Set(events.map((e) => e.modality))];
  const cities = [...new Set(events.map((e) => e.city))];

  const filtered = events.filter((e) => {
    if (modality !== "all" && e.modality !== modality) return false;
    if (city !== "all" && e.city !== city) return false;
    return true;
  });

  return (
    <Layout>
      <section className="bg-field-pattern py-20 md:py-28">
        <div className="container text-center">
          <Badge variant="outline" className="mb-4 border-muted-foreground/50 text-muted-foreground">Eventos</Badge>
          <h1 className="font-heading text-4xl uppercase md:text-5xl lg:text-6xl">
            Próximos <span className="text-foreground">Eventos</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Confira os eventos e competições esportivas da região.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          {/* Filters */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row">
            <Select value={modality} onValueChange={setModality}>
              <SelectTrigger className="w-full sm:w-48 bg-card">
                <SelectValue placeholder="Modalidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as modalidades</SelectItem>
                {modalities.map((m) => (
                  <SelectItem key={m} value={m}>{m}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={city} onValueChange={setCity}>
              <SelectTrigger className="w-full sm:w-48 bg-card">
                <SelectValue placeholder="Cidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as cidades</SelectItem>
                {cities.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Events list */}
          {filtered.length === 0 ? (
            <Card className="border-border/50 p-12 text-center">
              <Trophy className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
              <h3 className="mb-2 font-heading text-xl uppercase text-muted-foreground">Nenhum evento encontrado</h3>
              <p className="text-sm text-muted-foreground">Tente alterar os filtros para ver mais eventos.</p>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((event, i) => (
                <motion.div
                  key={event.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                >
                  <Card className="h-full border-border/50 card-hover">
                    <div className="p-6">
                      <div className="mb-3 flex gap-2">
                        <Badge variant="outline" className="border-muted-foreground/50 text-muted-foreground">{event.modality}</Badge>
                        <Badge variant="outline" className="border-border text-muted-foreground">{event.city}</Badge>
                      </div>
                      <h3 className="mb-3 font-heading text-xl uppercase">{event.name}</h3>
                      <div className="mb-4 space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          {new Date(event.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          {event.location}
                        </div>
                      </div>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="w-full font-heading uppercase tracking-wide">
                            Ver Detalhes
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg bg-card">
                          <DialogHeader>
                            <DialogTitle className="font-heading text-2xl uppercase">{event.name}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="flex gap-2">
                              <Badge className="bg-foreground text-background">{event.modality}</Badge>
                              <Badge variant="outline">{event.city}</Badge>
                            </div>
                            <p className="text-muted-foreground">{event.description}</p>
                            <div className="space-y-2 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                {new Date(event.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                {event.location}
                              </div>
                            </div>
                            <div>
                              <h4 className="mb-2 font-heading text-sm uppercase text-muted-foreground">Programação</h4>
                              <ul className="space-y-1">
                                {event.schedule.map((s) => (
                                  <li key={s} className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Clock className="h-3 w-3" />
                                    {s}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="mb-2 font-heading text-sm uppercase text-muted-foreground">Patrocinadores</h4>
                              <div className="flex gap-2">
                                {["Patrocinador A", "Patrocinador B"].map((p) => (
                                  <div key={p} className="rounded-md border border-border/50 bg-muted/30 px-3 py-1 text-xs text-muted-foreground">{p}</div>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="mb-2 font-heading text-sm uppercase text-muted-foreground">Galeria</h4>
                              <div className="grid grid-cols-3 gap-2">
                                {[1, 2, 3].map((n) => (
                                  <div key={n} className="aspect-square rounded-md bg-muted/50" />
                                ))}
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Events;
