"use client"

const partners = [
  "Furukawa",
  "CommScope",
  "Cisco",
  "Anatel",
  "Panduit",
  "Huawei",
]

export function Partners() {
  return (
    <section id="parceiros" className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
            Nossos Parceiros
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-mono">
            Empresas que confiam em nós
          </h2>
        </div>

        {/* Partner logos as text - clean monochrome style */}
        <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <div
              key={partner}
              className="flex items-center justify-center rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:border-foreground/20 hover:shadow-md"
            >
              <span className="text-lg font-bold tracking-tight text-muted-foreground/60 font-mono transition-colors duration-300 hover:text-foreground">
                {partner}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-24 relative overflow-hidden rounded-3xl bg-foreground p-12 lg:p-16">
          <div className="relative z-10 flex flex-col items-center text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold text-background sm:text-3xl font-mono text-balance">
                Pronto para modernizar sua infraestrutura?
              </h3>
              <p className="mt-3 text-background/60">
                Entre em contato e receba um orçamento personalizado para as
                necessidades da sua empresa.
              </p>
            </div>
            <a
              href="#contato"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-background px-8 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:opacity-90 lg:mt-0"
            >
              Fale com um Especialista
            </a>
          </div>
          {/* Decorative grid */}
          <div className="absolute inset-0 opacity-[0.03]">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
