"use client";

import Link from "next/link";
import { Trophy, Instagram, Facebook, Youtube, Mail, Phone } from "lucide-react";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/logo-h.png"
                alt="Na Hora do Jogo"
                width={120}
                height={120}
                priority
              />
              <span className="hidden font-heading text-lg font-bold uppercase tracking-wider">
                Na Hora do Jogo
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Conectando pessoas através do esporte em Sete Lagoas e região.
            </p>
            <div className="flex gap-3">
              <a href="#" className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-sm uppercase tracking-wider text-foreground">Navegação</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Home", path: "/" },
                { label: "Sobre", path: "/sobre" },
                { label: "Cobertura", path: "/cobertura" },
                { label: "Patrocínio", path: "/patrocinio" },
                { label: "Eventos", path: "/eventos" },
              ].map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-heading text-sm uppercase tracking-wider text-foreground">Contato Comercial</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">José Wilbur Cordeiro</p>
              <p>Cronista Esportivo</p>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>(31) 9 9121-4901</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>contato@nahoradojogo.com</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-4">
            <h4 className="font-heading text-sm uppercase tracking-wider text-foreground">Patrocine</h4>
            <p className="text-sm text-muted-foreground">
              Quer ver sua marca nos maiores eventos esportivos da região?
            </p>
            <Link
              href="/patrocinio"
              className="inline-block rounded-lg bg-primary px-6 py-3 font-heading text-sm font-bold uppercase tracking-wide text-primary-foreground transition-all hover:opacity-90"
            >
              Seja Patrocinador
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>© 2025 Na Hora do Jogo. Todos os direitos reservados. Sete Lagoas - MG</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
