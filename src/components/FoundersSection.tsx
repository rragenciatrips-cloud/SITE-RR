import { Award, HeartHandshake, PlayCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { Reveal } from './Reveal';

export function FoundersSection() {
  const { founderPhotos, foundersVideo } = SITE_CONFIG;
  const showVideoBlock =
    foundersVideo.enabled && Boolean(foundersVideo.videoUrl.trim());

  return (
    <section
      id="sobre-nos"
      aria-labelledby="founders-heading"
      className="py-16 sm:py-22 px-4 sm:px-6 bg-white border-y border-slate-200/70 scroll-mt-20"
    >
      <div className="max-w-[1140px] mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Composição fotográfica equilibrada */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative pb-2">
                <div className="relative w-full sm:w-[92%] aspect-[4/3] rounded-3xl overflow-hidden bg-[#052858] border-4 border-[#F3F5F6] shadow-xl">
                  <img
                    src={founderPhotos.couple}
                    alt="Vinícius Moura e Nara Soares Rocha, fundadores da RR Agência de Viagem, em sala VIP de aeroporto"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[center_18%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#052858]/90 via-[#052858]/15 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 pb-10 sm:pb-12 text-white">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FF9500]">
                      Atendimento humano de verdade
                    </p>
                    <p className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                      Vinícius Moura & Nara Soares Rocha
                    </p>
                  </div>
                </div>

                <div className="relative -mt-8 sm:-mt-10 pl-3 sm:pl-10 grid grid-cols-2 gap-3.5 sm:gap-4 z-10">
                  <figure className="rounded-2xl bg-[#F3F5F6] border-2 border-white shadow-lg overflow-hidden flex flex-col">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#052858]">
                      <img
                        src={founderPhotos.vinicius}
                        alt="Vinícius Moura, fundador da RR Agência de Viagem, em embarque no Plaza Premium Lounge"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-[center_18%] transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <figcaption className="p-3.5 bg-white">
                      <p className="font-display text-sm font-bold text-[#052858] leading-tight">
                        Vinícius Moura
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                        Especialista em Milhas · Método Passagem 90
                      </p>
                    </figcaption>
                  </figure>

                  <figure className="rounded-2xl bg-[#F3F5F6] border-2 border-white shadow-lg overflow-hidden flex flex-col">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#052858]">
                      <img
                        src={founderPhotos.nara}
                        alt="Nara Soares Rocha, responsável empresarial da RR Agência de Viagem, em destino de praia"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-[58%_25%] transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <figcaption className="p-3.5 bg-white">
                      <p className="font-display text-sm font-bold text-[#052858] leading-tight">
                        Nara Soares Rocha
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                        Gestão Empresarial & Atendimento
                      </p>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Narrativa humana */}
          <div className="lg:col-span-6">
            <Reveal delayMs={80}>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9E4F00] mb-2">
                Quem cuida da sua viagem
              </p>
              <h2
                id="founders-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#052858] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Pessoas reais cuidando de viagens reais.
              </h2>

              <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
                Por trás da RR Agência de Viagem existe um atendimento próximo,
                feito por quem acompanha cada detalhe da sua jornada como se fosse
                a própria viagem.
              </p>

              <div className="mt-6 space-y-4">
                <div className="p-5 sm:p-6 rounded-2xl bg-[#F3F5F6] border border-slate-200/80">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Award className="w-4 h-4 text-[#FF9500] shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#052858]">
                      Vinícius Moura
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    Fundador da RR, especialista em milhas aéreas, gestor de
                    viagens e criador do Método Passagem 90. Sua trajetória começou
                    na busca por uma renda extra, evoluindo com estudo prático e
                    dedicação até o desenvolvimento de estratégias em programas de
                    pontos, milhas e emissões aéreas.
                  </p>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-[#F3F5F6] border border-slate-200/80">
                  <div className="flex items-center gap-2.5 mb-2">
                    <HeartHandshake className="w-4 h-4 text-[#FF9500] shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#052858]">
                      Nara Soares Rocha
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    Esposa, parceira de trabalho e responsável empresarial da
                    agência conforme registro oficial (59.056.686 NARA SOARES
                    ROCHA), unindo organização, cuidado no relacionamento e
                    compromisso com cada cliente atendido.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Componente pronto para vídeo de apresentação de 30 a 60s (sem reprodução automática com som; oculto até vídeo real) */}
        {showVideoBlock && (
          <Reveal delayMs={100}>
            <div className="rounded-3xl bg-[#052858] text-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-2.5">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF9500]">
                  <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{foundersVideo.durationLabel}</span>
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  Conheça quem está por trás da RR Agência de Viagem.
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Assista à mensagem de apresentação de Vinícius Moura e Nara
                  Soares Rocha explicando como funciona o nosso atendimento.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl overflow-hidden bg-black/40 border border-white/15 aspect-video">
                  <video
                    src={foundersVideo.videoUrl}
                    poster={foundersVideo.posterUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  >
                    Seu navegador não suporta a reprodução deste vídeo.
                  </video>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
