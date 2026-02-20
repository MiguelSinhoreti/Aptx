import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const stats = [
  { value: "500+", label: "Projetos Realizados" },
  { value: "12+", label: "Anos de Experiência" },
  { value: "98%", label: "Clientes Satisfeitos" },
  { value: "24/7", label: "Suporte Técnico" },
]

export function About() {
  return (
    <section id="sobre" className="py-24 lg:py-32 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/about-team.jpg"
                alt="Equipe Aptx Solutions trabalhando em projeto de infraestrutura"
                fill
                className="object-cover"
                quality={85}
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-background p-6 shadow-2xl sm:p-8">
              <p className="text-4xl font-bold text-foreground font-mono">12+</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Anos de excelência
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-background/50">
              Sobre Nós
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl font-mono text-balance">
              Mais do que instalação de cabeamento
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-background/70">
              Na Aptx Solutions, oferecemos soluções completas para garantir que
              sua infraestrutura de TI atenda a todas as exigências do mercado.
              Nossa equipe de especialistas está pronta para fornecer suporte
              técnico, consultoria estratégica e acompanhamento em cada projeto.
            </p>
            <p className="mt-4 text-base leading-relaxed text-background/60">
              Atuamos com instalações de cabeamento de voz, dados de rede e fibra
              óptica, configuração de equipamentos, backbone por fibra, certificações
              de categoria 5e, 6, 6A, projetos para Data Centers e consultoria
              para homologação de produtos na Anatel.
            </p>
            <Link
              href="#contato"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:opacity-90 group"
            >
              Faça Agora Seu Orçamento
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-24 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-bold font-mono lg:text-5xl">{stat.value}</p>
              <p className="mt-2 text-sm text-background/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
