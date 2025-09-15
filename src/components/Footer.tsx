import {
  ArrowRight,
  EnvelopeSimple,
  FileText,
  GithubLogo,
  LinkedinLogo
} from '@phosphor-icons/react'

export const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 relative overflow-hidden border-t border-red-400">
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Lado esquerdo - Nome e redes sociais */}
          <div className="flex flex-col gap-4">
            {/* Nome */}
            <h3 className="bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent text-xl md:text-2xl font-bold">Diogo Lima</h3>

            {/* Ícones de redes sociais */}
            <div className="flex gap-2">
              <a
                href="https://github.com/Diogolima-creator"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 hover:bg-red-500/20 rounded-lg transition-all duration-300 group"
                title="GitHub"
              >
                <GithubLogo size={20} className="text-gray-300 group-hover:text-white transition-colors" />
              </a>

              <a
                href="https://www.linkedin.com/in/diogo-lima1408/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 hover:bg-red-500/20 rounded-lg transition-all duration-300 group"
                title="LinkedIn"
              >
                <LinkedinLogo size={20} className="text-gray-300 group-hover:text-white transition-colors" />
              </a>

              <a
                href="/resume2025.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 hover:bg-red-500/20 rounded-lg transition-all duration-300 group"
                title="CV"
              >
                <FileText size={20} className="text-gray-300 group-hover:text-white transition-colors" />
              </a>

              <a
                href="mailto:diogolimadev14@gmail.com"
                className="flex items-center justify-center w-10 h-10 hover:bg-red-500/20 rounded-lg transition-all duration-300 group"
                title="Email"
              >
                <EnvelopeSimple size={20} className="text-gray-300 group-hover:text-white transition-colors" />
              </a>
            </div>

            {/* Copyright */}
            <p className="text-sm text-gray-400">
              © 2025 Diogo Lima. Todos os direitos reservados.
            </p>
          </div>

          {/* Lado direito - Entre em Contato */}
          <div className="flex flex-col gap-4">
            <h4 className="text-lg md:text-xl font-semibold text-gray-200">Entre em Contato</h4>
            <div className="flex flex-col gap-3">
              <p className="text-gray-300 text-sm">
                Aberto a novas oportunidades e colaborações
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-gray-300 hover:text-red-400 transition-colors group"
              >
                <span className="text-sm">Vamos conversar</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
