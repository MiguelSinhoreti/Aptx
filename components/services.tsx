"use client"

import {
  Network,
  Shield,
  Camera,
  Wifi,
  Flame,
  Lock,
  Server,
  Headphones,
} from "lucide-react"

const services = [
  {
    icon: Network,
    title: "Cabeamento Estruturado",
    description:
      "Instalação e certificação de cabeamento metálico e óptico com padrões internacionais de qualidade.",
  },
  {
    icon: Shield,
    title: "Controle de Acesso",
    description:
      "Sistemas modernos de controle de acesso para garantir a segurança da sua empresa.",
  },
  {
    icon: Camera,
    title: "Câmeras de Segurança",
    description:
      "Montagem de CFTV com câmeras de alta resolução para monitoramento completo.",
  },
  {
    icon: Wifi,
    title: "Redes Sem Fio",
    description:
      "Projetos de cobertura Wi-Fi corporativa com alta performance e estabilidade.",
  },
  {
    icon: Flame,
    title: "Alarme de Incêndio",
    description:
      "Sistemas de detecção e alarme de incêndio conforme normas técnicas vigentes.",
  },
  {
    icon: Lock,
    title: "VPN & Segurança",
    description:
      "Configuração de redes VPN seguras para conectar filiais e equipes remotas.",
  },
  {
    icon: Server,
    title: "Data Centers",
    description:
      "Projeto e instalação de Data Centers com infraestrutura de alta disponibilidade.",
  },
  {
    icon: Headphones,
    title: "Suporte & Consultoria",
    description:
      "Consultoria especializada e suporte técnico para homologação de produtos na Anatel.",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
            Nossos Serviços
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl font-mono text-balance">
            Soluções completas em infraestrutura
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Oferecemos serviços especializados para atender todas as necessidades
            de telecomunicações e TI da sua empresa.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-foreground/20 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-foreground/5 p-3 transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
                <service.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <span className="mt-4 text-xs font-medium tracking-wider uppercase text-muted-foreground/50">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
