import {
  ArrowArcLeft,
  EnvelopeSimple,
  FileText,
  GithubLogo,
  HandPeace,
  LinkedinLogo,
  Rocket,
  SquaresFour,
  X
} from '@phosphor-icons/react'
import { useEffect, useState } from 'react'

export const FloatingNav = () => {
  const [isVisible, setIsVisible] = useState(true)
  const [activeNav, setActiveNav] = useState('hero')
  const [activeSocial, setActiveSocial] = useState('')
  const [isSocialOpen, setIsSocialOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const heroHeight = window.innerHeight
      
      // Mostra apenas quando está na seção Hero (primeira tela)
      setIsVisible(scrollY < heroHeight * 0.8)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '#hero', icon: Rocket, label: 'Hero' },
    { href: '#about', icon: HandPeace, label: 'Sobre' },
    { href: '#projects', icon: SquaresFour, label: 'Projetos' },
    { href: '#contact', icon: EnvelopeSimple, label: 'Contato' }
  ]

  const socialItems = [
    { href: 'https://github.com/Diogolima-creator', icon: GithubLogo, label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/diogo-lima1408/', icon: LinkedinLogo, label: 'LinkedIn' },
    { href: '/resume2025.pdf', icon: FileText, label: 'CV', download: true }
  ]

  return (
    <>
      {/* Menu de navegação horizontal (direita) - Hidden on mobile */}
      <div
        className={`hidden md:flex fixed top-[95%] right-[44%] transform -translate-y-1/2 z-50 transition-all duration-500 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
        }`}
      >
        <div className="bg-gradient-to-r from-[#180303] backdrop-blur-md border-2 border-red-400/50 rounded-full px-2 py-2">
          <div className="flex gap-3">
            {navItems.map((item, index) => {
              const IconComponent = item.icon
              return (
                                 <a
                   key={index}
                   href={item.href}
                   onClick={() => setActiveNav(item.href.replace('#', ''))}
                   className="group relative flex items-center justify-center w-8 h-8 rounded-full hover:bg-red-500/20 hover:border-red-400/60 transition-all duration-300"
                   title={item.label}
                 >
                   <IconComponent 
                     size={20} 
                     className={`${
                       activeNav === item.href.replace('#', '') 
                         ? 'text-red-400 group-hover:text-red-300 group-hover:scale-110 transition-all duration-300' 
                         : 'text-white group-hover:text-red-300 group-hover:scale-110 transition-all duration-300'
                     }`}
                   />
                 </a>
              )
            })}
          </div>
        </div>
      </div>

      {/* Menu social vertical (esquerda) - Hidden on mobile */}
      <div
        className={`hidden md:flex fixed right-[3%] top-[85%] transform -translate-y-1/2 z-50 transition-all duration-500 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-3">
          {/* Ícones sociais (aparecem quando aberto) */}
          {socialItems.map((item, index) => {
            const IconComponent = item.icon
            return (
              <a
                key={index}
                href={item.href}
                onClick={() => setActiveSocial(item.label.toLowerCase())}
                target="_blank"
                rel="noopener noreferrer"
                download={('download' in item && (item as any).download) ? '' : undefined}
                className={`group relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-500 shadow-[0_0_15px_rgba(255,255,255,0.3)] ${
                   activeSocial === item.label.toLowerCase()
                     ? 'bg-gradient-to-r from-[#000000] border-red-400/60'
                     : 'bg-gradient-to-r from-[#000000] border-red-400/30 hover:bg-red-500/20 hover:border-red-400/60'
                 } ${
                   isSocialOpen 
                     ? 'opacity-100 translate-y-0 scale-100' 
                     : 'opacity-0 translate-y-4 scale-75'
                 }`}
                 style={{
                   transitionDelay: isSocialOpen ? `${(socialItems.length - 1 - index) * 150}ms` : '0ms',
                   transform: isSocialOpen 
                     ? 'translateY(0) scale(1)' 
                     : 'translateY(16px) scale(0.75)'
                 }}
                title={item.label}
              >
                <IconComponent 
                  size={24} 
                  className={`${
                    activeSocial === item.label.toLowerCase()
                      ? 'text-red-300 group-hover:scale-110 transition-all duration-300'
                      : 'text-white group-hover:text-red-300 group-hover:scale-110 transition-all duration-300'
                  }`}
                />
              </a>
            )
          })}

          {/* Botão toggle para abrir/fechar */}
                     <button
             onClick={() => setIsSocialOpen(!isSocialOpen)}
                          className="group relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all 
              duration-300 bg-gradient-to-r from-[#000000] border-red-400/30 hover:bg-red-500/20 hover:border-red-400/60 shadow-[0_0_15px_rgba(255,255,255,0.3)]"
             title={isSocialOpen ? 'Fechar' : 'Abrir'}
           >
                         <div className={`transition-all duration-500 ${isSocialOpen ? 'rotate-180' : ''}`}>
               {isSocialOpen ? (
                 <X 
                   size={24} 
                   className="text-white group-hover:text-red-300 group-hover:scale-110 transition-all duration-300"
                 />
               ) : (
                 <ArrowArcLeft
                   size={24} 
                   className="text-white group-hover:text-red-300 group-hover:scale-110 transition-all duration-300 -rotate-210"
                 />
               )}
             </div>
          </button>
        </div>
      </div>
    </>
  )
}
