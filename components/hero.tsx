import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-foreground/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/10 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-background animate-pulse" />
            <span className="text-xs font-medium tracking-wider uppercase text-background/80">
              Infraestrutura & Telecomunicações
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-background sm:text-5xl lg:text-7xl text-balance font-mono leading-[1.1]">
            Soluções que conectam o futuro da sua empresa
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-background/70">
            Trabalhamos lado a lado para ajudar a sua empresa a alcançar o melhor
            custo-benefício em projetos de cabeamento, redes e infraestrutura de TI.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="#contato"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-background px-8 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-background/90"
            >
              Solicite um Orçamento
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#servicos"
              className="inline-flex items-center justify-center rounded-full border border-background/30 px-8 py-3.5 text-sm font-semibold text-background transition-all duration-300 hover:bg-background/10"
            >
              Nossos Serviços
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
