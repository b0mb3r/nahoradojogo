"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, User, Instagram, Facebook, Youtube, Send } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", company: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Mensagem enviada!", description: "Entraremos em contato em breve." });
    setForm({ name: "", company: "", phone: "", message: "" });
  };

  return (
    <Layout>
      <section className="bg-field-pattern py-20 md:py-28">
        <div className="container text-center">
          <Badge variant="outline" className="mb-4 border-muted-foreground/50 text-muted-foreground">Contato</Badge>
          <h1 className="font-heading text-4xl uppercase md:text-5xl lg:text-6xl">
            Fale <span className="text-foreground">Conosco</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Entre em contato para fechar sua parceria ou tirar dúvidas.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
            {/* Contact info */}
            <div className="space-y-6">
              <Card className="border-border/50 p-6">
                <h3 className="mb-4 font-heading text-xl uppercase">Contato Comercial</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">José Wilbur Cordeiro</p>
                      <p className="text-sm text-muted-foreground">Cronista Esportivo</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <span className="text-muted-foreground">(31) 9 9121-4901</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <span className="text-muted-foreground">contato@nahoradojogo.com</span>
                  </div>
                </div>
              </Card>

              <Card className="border-border/50 p-6">
                <h3 className="mb-4 font-heading text-xl uppercase">Mídias Sociais</h3>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, label: "Instagram" },
                    { icon: Facebook, label: "Facebook" },
                    { icon: Youtube, label: "YouTube" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href="#"
                      className="flex items-center gap-2 rounded-lg border border-border/50 px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-foreground/50 hover:text-foreground"
                    >
                      <social.icon className="h-5 w-5" />
                      {social.label}
                    </a>
                  ))}
                </div>
              </Card>
            </div>

            {/* Form */}
            <Card className="border-border/50 p-6">
              <h3 className="mb-6 font-heading text-xl uppercase">Envie uma Mensagem</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    placeholder="Seu nome"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="bg-muted/30"
                    required
                  />
                </div>
                <div>
                  <Input
                    placeholder="Empresa"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="bg-muted/30"
                  />
                </div>
                <div>
                  <Input
                    placeholder="Telefone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="bg-muted/30"
                    required
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Sua mensagem..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="min-h-32 bg-muted/30"
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full font-heading uppercase tracking-wide">
                  <Send className="mr-2 h-5 w-5" />
                  Enviar Mensagem
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
