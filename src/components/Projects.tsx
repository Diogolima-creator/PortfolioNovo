import { ArrowUpRight, GithubLogo, PlayCircle, Trophy } from '@phosphor-icons/react'
import { useState } from 'react'
import {
  SiExpo,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGoogle,
  SiMercadopago,
  SiMongodb,
  SiNodedotjs,
  SiOpenai,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript
} from 'react-icons/si'
import { TbBrandSocketIo } from 'react-icons/tb'

export const Projects = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)

  const openVideo = (url: string) => {
    setVideoUrl(url)
    setIsVideoOpen(true)
  }

  const closeVideo = () => {
    setIsVideoOpen(false)
    setVideoUrl(null)
  }

  const projects = [
    {
      id: 1,
      title: "SimuladorOBR - TCC ",
      year: 2025,
      description: "Plataforma completa para geração de simulados da Olimpíada Brasileira de Robótica usando IA. Frontend React moderno com sistema de questões, cronômetro e revisão. Backend Node.js com OpenAI GPT-4 para criação automática de questões baseadas em provas históricas (2019-2023). Sistema de validação dupla com gpt-4-nano para garantia de qualidade das questões geradas.",
      image: "/obr.png", // Você precisará adicionar esta imagem
      techStack: [
        { name: "React", icon: SiReact },
        { name: "TypeScript", icon: SiTypescript },
        { name: "Node.js", icon: SiNodedotjs },
        { name: "OpenAI", icon: SiOpenai },
        { name: "Tailwind CSS", icon: SiTailwindcss },
        { name: "Express", icon: SiExpress }
      ],
      links: [
        { name: "Visitar", icon: ArrowUpRight, href: "https://obr-simulador.vercel.app", color: "text-green-400" }
      ],
      achievement: "TCC de Graduação - Oportunidade de apresentar no WRE (Workshop de Robótica Educacional)"
    },
    {
      id: 2,
      title: "Connect - Gestão de Igrejas",
      year: 2025,
      description: "Sistema completo para gestão e administração de igrejas desenvolvido em React Native. Inclui controle de membros, visitantes, eventos, orações, trilhas de aprendizado, biblioteca, hierarquia organizacional e sistema de notificações. Interface moderna com navegação intuitiva e funcionalidades offline.",
      image: "/connect.png", // Você precisará adicionar esta imagem
      techStack: [
        { name: "React Native", icon: SiReact },
        { name: "TypeScript", icon: SiTypescript },
        { name: "Expo", icon: SiExpo },
        { name: "Firebase", icon: SiFirebase },
        { name: "NativeWind", icon: SiTailwindcss }
      ],
      links: [
        { name: "Em desenvolvimento", icon: GithubLogo, href: "#", color: "text-orange-400" },
        { name: "Vídeo", icon: PlayCircle, href: "#", color: "text-yellow-400", videoUrl: "https://firebasestorage.googleapis.com/v0/b/galeriadefotos-bd42d.appspot.com/o/Screen_Recording_20250915_132951_connect.mp4?alt=media&token=6dff6ea9-5e63-4fae-aad5-8b1fb6c3cb94" }
      ]
    },
    {
      id: 3,
      title: "Integra UFMS ",
      year: 2024,
      description: "Algoritmo inteligente para organização automatizada de quartos de hotel, levando em conta gênero, cidade de origem, escola e projeto dos participantes. Reduz trabalho manual de 4h30 para apenas 1 hora usando algoritmos genéticos e força bruta otimizada.\n\nAcesso de teste:\nEmail: teste@gmail.com\nSenha: 123teste",
      image: "/integraUfms.png",
      techStack: [
        { name: "Python", icon: SiPython },
        { name: "FastAPI", icon: SiFastapi },
        { name: "Algoritmos IA", icon: SiOpenai }
      ],
      links: [
        { name: "Visitar", icon: ArrowUpRight, href: "https://integra-ufms.vercel.app", color: "text-green-400" }
      ],
      achievement: "Redução de 80% no tempo de organização manual"
    },
    {
      id: 4,
      title: "Blog Portfolio",
      year: 2024,
      description: "Aqui você encontra mais detalhes de todos os projetos. Posto sempre atualizações sobre minha vida e desenvolvimento.",
      image: "/blog.png",
      techStack: [
        { name: "React", icon: SiReact },
        { name: "TypeScript", icon: SiTypescript },
        { name: "Tailwind CSS", icon: SiTailwindcss }
      ],
      links: [
        { name: "Visitar", icon: ArrowUpRight, href: "https://portfolio-pearl-omega-12.vercel.app/", color: "text-green-400" }
      ]
    },
    {
      id: 5,
      title: "Sistema Finanças",
      year: 2022,
      description: "Sistema completo de gestão financeira com recursos de rede social. Inclui controle de orçamento, categorias, grupos compartilhados, dashboard analítico e sistema de amigos para colaboração financeira.\n\nAcesso de teste:\nEmail: teste@gmail.com\nSenha: 123teste",
      image: "/finan.png",
      techStack: [
        { name: "React", icon: SiReact },
        { name: "Node.js", icon: SiNodedotjs },
        { name: "MongoDB", icon: SiMongodb },
        { name: "Firebase", icon: SiFirebase }
      ],
      links: [
        { name: "Visitar", icon: ArrowUpRight, href: "https://finan-front.vercel.app", color: "text-green-400" }
      ],
      achievement: null
    },
    {
      id: 6,
      title: "Voice IA ",
      year: 2022,
      description: "Plataforma SaaS completa para clonagem de voz com IA. Frontend React com auth Google, sistema de energia/planos, fila WebSocket em tempo real. Backend FastAPI + RVC com modelos treinados até 2k épocas. Integração completa Mercado Pago com WebHooks, Firebase Storage e sistema de demonstração gratuita.",
      image: "/voiceia.png",
      techStack: [
        { name: "React", icon: SiReact },
        { name: "FastAPI", icon: SiFastapi },
        { name: "Python/RVC", icon: SiPython },
        { name: "WebSocket", icon: TbBrandSocketIo },
        { name: "Google Auth", icon: SiGoogle },
        { name: "Mercado Pago", icon: SiMercadopago },
        { name: "Firebase", icon: SiFirebase }
      ],
      links: [
        { name: "Visitar", icon: ArrowUpRight, href: "https://ai-voice-five.vercel.app/", color: "text-green-400" }
      ]
    }
  ]

  return (
    <section id="projects" className="min-h-screen w-full bg-black text-white py-12 px-4">
      <div className="w-full max-w-7xl mx-auto">
        {/* Título principal */}
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center"># Projects</h2>

        {/* Grid de projetos */}
        <div className="space-y-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gradient-to-r from-[#180303] backdrop-blur-md border-2 border-red-400/50 rounded-2xl p-4 hover:border-red-400/70 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Preview do projeto (lado esquerdo) */}
                <div className="lg:w-2/5">
                  <div className="relative bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
                    {/* Barra do navegador simulada */}
                    <div className="flex items-center gap-2 p-2 bg-gray-800 border-b border-gray-700">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                    </div>
                    
                    {/* Imagem do projeto */}
                    <div className="bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-72 object-cover"
                        />
                      ) : (
                        <div className="text-gray-500 text-center">
                          <div className="text-3xl mb-1">📱</div>
                          <p className="text-xs">Screenshot do {project.title}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Detalhes do projeto (lado direito) */}
                <div className="lg:w-3/5 flex flex-col justify-between">
                  <div>
                    {/* Título */}
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className="text-lg md:text-xl font-bold">{project.title}</h3>
                      {project.year && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 border border-gray-700 text-gray-300">
                          {project.year}
                        </span>
                      )}
                    </div>

                    {/* Descrição */}
                    <p className="text-gray-300 text-xs md:text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech Stack - Formato da imagem */}
                    <div className="mt-6">
                      <h4 className="text-sm font-semibold text-gray-400 mb-4 text-start">Tech Stack</h4>
                      <div className="flex flex-wrap justify-start gap-3">
                        {project.techStack.map((tech, index) => {
                          const IconComponent = tech.icon
                          return (
                            <div
                              key={index}
                              className="flex flex-col items-center min-w-[60px]"
                            >
                              <IconComponent 
                                size={24} 
                                className="text-gray-300 mb-2" 
                              />
                              <span className="text-xs font-medium text-gray-300 text-center">
                                {tech.name}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Achievement */}
                    {project.achievement && (
                      <div className="mt-4 flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg">
                        <Trophy size={14} className="text-yellow-400" />
                        <span className="text-xs text-yellow-400 font-medium">
                          {project.achievement}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.links.map((link, index) => {
                      const IconComponent = link.icon
                      const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                        if (link.name === 'Vídeo' && (link as any).videoUrl) {
                          e.preventDefault()
                          openVideo((link as any).videoUrl)
                        }
                      }
                      return (
                        <a
                          key={index}
                          href={link.href}
                          onClick={handleClick}
                          target={link.name === 'Visitar' ? '_blank' : undefined}
                          rel={link.name === 'Visitar' ? 'noopener noreferrer' : undefined}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 hover:border-gray-600 rounded-lg transition-all duration-300 group cursor-pointer"
                        >
                          <IconComponent size={14} className={link.color} />
                          <span className="text-xs text-gray-300 group-hover:text-white transition-colors">
                            {link.name}
                          </span>
                        </a>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Vídeo */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/70" onClick={closeVideo}></div>
          <div className="relative z-10 w-[90%] max-w-3xl bg-gray-900 border border-gray-700 rounded-xl overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
              <h4 className="text-sm font-semibold text-gray-200">Preview do Projeto</h4>
              <button onClick={closeVideo} className="text-gray-400 hover:text-white transition-colors text-sm">Fechar</button>
            </div>
            <div className="bg-black">
              {videoUrl && (
                <video
                  key={videoUrl}
                  src={videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-[60vh] object-contain bg-black"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
