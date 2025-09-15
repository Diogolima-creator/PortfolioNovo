import {
  Atom,
  Briefcase,
  Cloud,
  Code,
  Crown,
  Cube,
  Database,
  FileCss,
  FileHtml,
  FileJs,
  FileJsx,
  FilePy,
  FileTs,
  FileTsx,
  GitBranch,
  GraduationCap,
  Lightning,
  Package,
  PaintBrush,
  Star,
  Trophy,
  User,
  VideoCamera
} from '@phosphor-icons/react'

export const About = () => {
  const techStack = [
    { name: 'React', icon: Atom, color: 'text-blue-400' },
    { name: 'TypeScript', icon: FileTs, color: 'text-blue-600' },
    { name: 'Next.js', icon: Code, color: 'text-white' },
    { name: 'Node.js', icon: FileJs, color: 'text-green-500' },
    { name: 'Python', icon: FilePy, color: 'text-yellow-500' },
    { name: 'PostgreSQL', icon: Database, color: 'text-blue-300' },
    { name: 'MongoDB', icon: Database, color: 'text-green-400' },
    { name: 'Docker', icon: Package, color: 'text-blue-500' },
    { name: 'AWS', icon: Cloud, color: 'text-orange-500' },
    { name: 'Git', icon: GitBranch, color: 'text-orange-400' },
    { name: 'Figma', icon: PaintBrush, color: 'text-purple-400' },
    { name: 'Tailwind', icon: FileCss, color: 'text-cyan-400' },
    { name: 'Vite', icon: Lightning, color: 'text-purple-500' },
    { name: 'Prisma', icon: Database, color: 'text-blue-400' },
    { name: 'Zustand', icon: Cube, color: 'text-orange-300' },
    { name: 'Framer', icon: VideoCamera, color: 'text-purple-300' },
    { name: 'HTML', icon: FileHtml, color: 'text-orange-500' },
    { name: 'CSS', icon: FileCss, color: 'text-blue-500' },
    { name: 'JavaScript', icon: FileJs, color: 'text-yellow-400' },
    { name: 'JSX', icon: FileJsx, color: 'text-blue-400' },
    { name: 'TSX', icon: FileTsx, color: 'text-blue-600' }
  ]

  return (
    <section id="about" className="min-h-screen bg-black text-white py-12 px-4">
      <div className="w-full max-w-7xl mx-auto">
        {/* Título principal */}
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center"># Sobre</h2>

        <div className="flex flex-col lg:flex-row w-full gap-4 mb-4">
          {/* Card da foto de perfil */}
          <div className="h-64 md:h-80 lg:h-72 w-full lg:w-[20%] bg-gradient-to-r from-[#180303] backdrop-blur-md border-2 border-red-400/50 rounded-2xl p-4">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-red-400/30">
              <img
                src="/profile4.jpg"
                alt="Diogo Lima"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Card do texto About */}
          <div className="min-h-64 md:min-h-80 lg:h-72 w-full lg:w-[80%] bg-gradient-to-r from-[#180303] backdrop-blur-md border-2 border-red-400/50 rounded-2xl p-4">
            <h3 className="text-lg md:text-xl font-bold mb-3">Sobre</h3>
            <div className="text-gray-300 text-xs md:text-sm leading-relaxed">
              <p>
                Já estou há 4 anos estudando desenvolvimento web, com foco em <span className="text-blue-400">React</span> e suas modulações. Quando tinha 11 anos, fiquei curioso sobre programação e criei um servidor de <span className="text-green-400">Minecraft</span>. Embora não tenha me dedicado totalmente aos estudos naquela época, essa experiência me despertou o interesse pela programação. Aos 17 anos, comecei a estudar <span className="text-blue-400">C</span> e me apaixonei por construir algoritmos que ajudam as pessoas em suas vidas. Estou determinado a conseguir experiência e crescer profissionalmente. Aprendo com facilidade, procuro sempre me esforçar ao máximo para adquirir conhecimento, além de ser comunicativo e pró-ativo. Tenho domínio em <span className="text-orange-400">HTML</span>, <span className="text-yellow-400">JavaScript</span>, <span className="text-blue-400">CSS</span>, <span className="text-cyan-400">React.js</span>, <span className="text-purple-400">Redux</span>, <span className="text-pink-400">Styled-components</span>, <span className="text-green-400">Node.js</span>, <span className="text-gray-400">Express.js</span>, <span className="text-green-500">MongoDB</span> e <span className="text-blue-500">MySQL</span> (CRUD).
              </p>
            </div>

            {/* Achievement */}
            <div className="mt-4 p-3 bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-400/30 rounded-lg">
              <p className="text-red-400 font-semibold text-xs md:text-sm">
                📰 Artigo publicado no WRE
              </p>
            </div>
          </div>
        </div>

        {/* Tech Stack com animação marquee CSS */}
        <div className="mt-2 bg-gradient-to-r from-[#180303] backdrop-blur-md border-2 border-red-400/50 rounded-2xl p-4">
          <h3 className="text-lg md:text-xl font-bold mb-4">Tech Stack</h3>
          <div className="relative overflow-hidden">
            <div 
              className="group flex overflow-hidden p-2 [gap:var(--gap)] flex-row [--duration:40s] [--gap:2rem]"
              style={{ '--duration': '40s', '--gap': '2rem' } as React.CSSProperties}
            >
              <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row">
                {techStack.map((tech, index) => {
                  const IconComponent = tech.icon
                  return (
                    <div
                      key={index}
                      className="flex flex-col items-center p-3 rounded-lg transition-all duration-300 group-hover:scale-110 min-w-[100px] hover:scale-110 hover:-translate-y-1"
                    >
                      <IconComponent
                        size={28}
                        className={`mb-1 transition-all duration-300 ${tech.color} group-hover:scale-110`}
                      />
                      <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-all duration-300">
                        {tech.name}
                      </span>
                    </div>
                  )
                })}
              </div>
              {/* Duplicação para efeito infinito */}
              <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row" aria-hidden="true">
                {techStack.map((tech, index) => {
                  const IconComponent = tech.icon
                  return (
                    <div
                      key={`duplicate-${index}`}
                      className="flex flex-col items-center p-3 rounded-lg transition-all duration-300 group-hover:scale-110 min-w-[100px] hover:scale-110 hover:-translate-y-1"
                    >
                      <IconComponent
                        size={28}
                        className={`mb-1 transition-all duration-300 ${tech.color} group-hover:scale-110`}
                      />
                      <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-all duration-300">
                        {tech.name}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* RoadMap e Spotify Playlist */}
        <div className="flex flex-col lg:flex-row gap-4 mt-2">
          {/* RoadMap - 60% */}
          <div className="w-full lg:w-[60%] bg-gradient-to-r from-[#180303] backdrop-blur-md border-2 border-red-400/50 rounded-2xl p-4">
            <h3 className="text-lg md:text-xl font-bold mb-4">RoadMap</h3>
            <div className="relative flex items-center justify-between h-full w-full">

               {/* Linha base (cinza) */}
               <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-0.5 bg-gray-600"></div>

               {/* Linha de progresso (verde) - 33.33% (2/6 etapas) */}
               <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[50%] h-0.5 bg-yellow-500"></div>

               <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[30%] h-0.5 bg-green-500"></div>


               {/* Container das etapas */}
               <div className="flex justify-between items-start relative z-10 w-full">
                {/* Estudos - Concluído */}
                <div className="flex flex-col items-center mb-2 md:mb-6">
                  <div className="w-8 md:w-10 h-8 md:h-10 bg-green-500 rounded-full flex items-center justify-center mb-2 md:mb-6">
                    <GraduationCap size={16} className="md:size-5 text-black" />
                  </div>
                  <span className="text-xs text-gray-300 text-center">Estudos</span>
                </div>

                {/* Estágio - Concluído */}
                <div className="flex flex-col items-center mb-2 md:mb-6">
                  <div className="w-8 md:w-10 h-8 md:h-10 bg-green-500 rounded-full flex items-center justify-center mb-2 md:mb-6">
                    <Briefcase size={16} className="md:size-5 text-black" />
                  </div>
                  <span className="text-xs text-gray-300 text-center">Estágio</span>
                </div>

                {/* Junior - Em progresso */}
                <div className="flex flex-col items-center mb-2 md:mb-6">
                  <div className="w-8 md:w-10 h-8 md:h-10 bg-yellow-500 rounded-full flex items-center justify-center mb-2 md:mb-6">
                    <User size={16} className="md:size-5 text-black" />
                  </div>
                  <span className="text-xs text-gray-300 text-center">Junior</span>
                </div>

                {/* Pleno - Planejado */}
                <div className="flex flex-col items-center mb-2 md:mb-6">
                  <div className="w-8 md:w-10 h-8 md:h-10 border-2 border-gray-500 rounded-full flex items-center justify-center mb-2 md:mb-6">
                    <Star size={16} className="md:size-5 text-gray-200" />
                  </div>
                  <span className="text-xs text-gray-400 text-center">Pleno</span>
                </div>

                {/* Senior - Planejado */}
                <div className="flex flex-col items-center mb-2 md:mb-6">
                  <div className="w-8 md:w-10 h-8 md:h-10 border-2 border-gray-500 rounded-full flex items-center justify-center mb-2 md:mb-6">
                    <Trophy size={16} className="md:size-5 text-gray-200" />
                  </div>
                  <span className="text-xs text-gray-400 text-center">Senior</span>
                </div>

                {/* CTO - Planejado */}
                <div className="flex flex-col items-center mb-2 md:mb-6">
                  <div className="w-8 md:w-10 h-8 md:h-10 border-2 border-gray-500 rounded-full flex items-center justify-center mb-2 md:mb-6">
                    <Crown size={16} className="md:size-5 text-gray-200" />
                  </div>
                  <span className="text-xs text-gray-400 text-center">CTO</span>
                </div>
              </div>
            </div>
          </div>

          {/* Spotify Playlist - 40% */}
          <div className="w-full lg:w-[40%] bg-gradient-to-r from-[#180303] backdrop-blur-md border-2 border-red-400/50 rounded-2xl p-4">
            <h3 className="text-lg md:text-xl font-bold mb-4">Música do Momento</h3>
            <div className="h-full flex flex-col justify-center">
              {/* Spotify Embed */}
              <iframe 
                data-testid="embed-iframe" 
                style={{ borderRadius: '12px' }} 
                src="https://open.spotify.com/embed/track/4oVib4blXVES2NPP9v317A?utm_source=generator" 
                width="100%" 
                height="200" 
                frameBorder="0" 
                allowFullScreen 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
                className="rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
