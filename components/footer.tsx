import Link from "next/link"

const footerLinks = {
  servicos: [
    { label: "Cabeamento Estruturado", href: "#servicos" },
    { label: "Controle de Acesso", href: "#servicos" },
    { label: "Câmeras de Segurança", href: "#servicos" },
    { label: "Redes Sem Fio", href: "#servicos" },
    { label: "Data Centers", href: "#servicos" },
  ],
  empresa: [
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Parceiros", href: "#parceiros" },
    { label: "Contato", href: "#contato" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-foreground flex items-center justify-center font-mono text-sm font-bold text-background">
                Ax
              </div>
              <span className="text-lg font-bold tracking-tight font-mono text-foreground">
                Aptx Solutions
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Soluções completas em infraestrutura de TI e telecomunicações.
              Trabalhamos com excelência para conectar o futuro da sua empresa.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-foreground">
              Serviços
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.servicos.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-foreground">
              Empresa
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            {'© 2026 Aptx Solutions. Todos os direitos reservados.'}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Política de Privacidade
            </Link>
            <Link
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
