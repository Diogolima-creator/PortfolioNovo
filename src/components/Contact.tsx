import {
  ChatCircle,
  EnvelopeSimple,
  Rocket,
  User
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { type FormEvent, useState } from 'react'

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    const formData = new FormData(e.currentTarget)
    const name = (formData.get('name') as string || '').trim()
    const email = (formData.get('email') as string || '').trim()
    const subject = (formData.get('subject') as string || '').trim()
    const message = (formData.get('message') as string || '').trim()

    if (!name || !email || !subject || !message) {
      setSubmitStatus('error')
      setIsSubmitting(false)
      return
    }

    try {
      const payload = new FormData()
      payload.append('name', name)
      payload.append('email', email)
      payload.append('subject', subject)
      payload.append('message', message)
      payload.append('_replyto', email)
      payload.append('_subject', `Portfolio Contact: ${subject}`)

      const response = await fetch('https://formspree.io/f/meolwlvj', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: payload
      })
 
      let json: any = null
      try {
        json = await response.json()
      } catch (_) {
        // corpo pode estar vazio; segue apenas com response.ok
      }

      console.log('Formspree resolved response:', json.ok)

      const success = json.ok 
 
      if (success) {
        setSubmitStatus('success')
      } else {
        console.warn('Formspree error', { status: response.status, json })
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Submit failed', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      // Limpa a mensagem após 6s
      setTimeout(() => setSubmitStatus(null), 6000)
    }
  }

  return (
    <section id="contact" className="min-h-screen bg-black text-white py-12 px-4">
      <div className="w-full max-w-7xl mx-auto flex flex-col justify-center items-center">
        {/* Título */}
        <motion.div
          className="text-center md:text-start mb-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            # <span className="text-red-400 border-b-2 border-red-400">Contato</span>
          </h2>
        </motion.div>

        {/* Container do card externo */}
        <div className="w-full max-w-6xl flex justify-center items-center relative">
          {/* Imagem de fundo com position absolute */}
          <motion.img
            src="/nebulosa.png"
            alt="Background"
            className="absolute inset-0 w-full h-full object-cover rounded-2xl opacity-50 md:opacity-100"
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.5,
              ease: "easeOut"
            }}
            viewport={{ once: true }}
          />

          {/* Card externo */}
          <motion.div
            className="relative z-10 w-full flex justify-center items-center border border-red-400/50 rounded-2xl p-4 md:p-8"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              ease: "easeOut"
            }}
            viewport={{ once: true }}
          >
            {/* Card interno */}
            <motion.div
              className="bg-transparent w-full max-w-lg backdrop-blur-xl border border-red-400/50 rounded-xl p-4 md:p-8 shadow-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
            >
              {/* Título do formulário */}
              <div className="text-center">
                <h3 className="text-xl md:text-2xl font-bold text-red-400 mb-3">Entre em Contato</h3>
                <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
                  Seja para fazer uma pergunta, colaborar em um projeto ou apenas dizer olá,
                  sinta-se à vontade para entrar em contato!
                </p>
              </div>

              {/* Formulário */}
              <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
                {/* Nome e Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Nome
                    </label>
                    <div className="relative">
                      <User size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Seu nome"
                        required
                        className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-400 focus:ring-1 focus:ring-red-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <EnvelopeSimple size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="seu.email@exemplo.com"
                        required
                        className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-400 focus:ring-1 focus:ring-red-400 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Assunto */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Assunto
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Sobre o que você gostaria de conversar?"
                    required
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-400 focus:ring-1 focus:ring-red-400 transition-colors"
                  />
                </div>

                {/* Mensagem */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Mensagem
                  </label>
                  <div className="relative">
                    <ChatCircle size={20} className="absolute left-3 top-3 text-gray-400" />
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      placeholder="Conte-me sobre seu projeto ou ideia..."
                      required
                      className="w-full h-20 pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-400 focus:ring-1 focus:ring-red-400 transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Mensagem de Status */}
                {submitStatus === 'success' && (
                  <div className="text-center p-3 bg-green-500/20 border border-green-500/50 rounded-lg">
                    <p className="text-green-400 text-sm">
                      ✅ Mensagem enviada com sucesso! Entrarei em contato em breve.
                    </p>
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div className="text-center p-3 bg-red-500/20 border border-red-500/50 rounded-lg">
                    <p className="text-red-400 text-sm">
                      ❌ Erro ao enviar mensagem. Tente novamente mais tarde.
                    </p>
                  </div>
                )}

                {/* Botão de Envio */}
                <div className="text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-8 py-3 mb-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-medium rounded-lg border border-red-400/50 hover:border-red-400 transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
                  >
                    <Rocket size={20} className="text-red-300" />
                    {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                  </button>
                </div>
              </form>

              {/* Rodapé */}
              <div className="border-t border-gray-600/50">
                <p className="text-xs text-gray-400 text-center">
                  Suas mensagens são enviadas diretamente para meu email pessoal.
                  Responderei o mais breve possível!
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
