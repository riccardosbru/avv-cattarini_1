/*
 * HOME PAGE – Avv. Antonio Cattarini
 * Design: Minimalismo Nordico Istituzionale
 */

import { Link } from "wouter";
import { ArrowRight, Scale, CheckCircle, Star, MapPin, Phone, ChevronRight, Gavel, Globe, Briefcase } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427002880/njcmPJh3CSxViANAxVByxY/hero-studio-legale-nUkyBCgDwBvyzzV2xTSVKZ.webp";
const PORTRAIT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427002880/njcmPJh3CSxViANAxVByxY/avvocata-portrait-XsmjxfAZbbxy63PB4eUeJC.webp";
const PENALE_BG_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427002880/njcmPJh3CSxViANAxVByxY/codice-rosso-bg-jtVKwgXRq6yGjV3Yg7HWgF.webp";
const SCALES_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663427002880/njcmPJh3CSxViANAxVByxY/giustizia-scales-QhtThB9stsYwCEgDK6wmWF.webp";

function useIntersectionObserver(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function FadeSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useIntersectionObserver();
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
      {children}
    </div>
  );
}

const aree = [
  { icon: <Scale size={22} />, title: "Diritto Penale", desc: "Difesa di imputati e vittime in ogni fase del procedimento penale, dalle indagini preliminari al giudizio di Cassazione.", href: "/aree-di-attivita" },
  { icon: <Globe size={22} />, title: "MAE & Estradizione", desc: "Assistenza specializzata in mandato d'arresto europeo, estradizione e procedimenti penali con profili internazionali.", href: "/aree-di-attivita" },
  { icon: <Gavel size={22} />, title: "Criminalità Organizzata", desc: "Difesa in procedimenti per reati associativi e criminalità organizzata, con esperienza nei processi di maggiore complessità.", href: "/aree-di-attivita" },
  { icon: <Briefcase size={22} />, title: "Penale d'Impresa", desc: "Diritto penale applicato ad ambiente, sanità, impresa, pubblica amministrazione e lavoro. Legal design e innovazione giuridica.", href: "/aree-di-attivita" },
];

const perche = [
  { num: "01", title: "Penalista nell'Animo", desc: "Una carriera costruita interamente attorno al diritto penale in tutte le sue sfaccettature, con piena dedizione sia alla difesa degli imputati sia all'assistenza delle vittime." },
  { num: "02", title: "Visione Interdisciplinare", desc: "Approfondimento specifico del diritto penale applicato ad altri ambiti: ambiente, sanità, impresa, pubblica amministrazione, lavoro. Una competenza rara, costruita sul campo." },
  { num: "03", title: "Dimensione Internazionale", desc: "Esperienza consolidata in mandato d'arresto europeo (MAE), estradizione e procedimenti transnazionali, con una visione che va oltre i confini nazionali." },
  { num: "04", title: "Innovazione e Legal Design", desc: "Tra i pochi penalisti ad aver integrato legal design e innovazione nella propria pratica, per una comunicazione giuridica più chiara ed efficace verso il cliente." },
];

export default function Home() {
  return (
    <main>
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Studio Legale Avv. Antonio Cattarini" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[var(--navy)]/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy)]/90 via-[var(--navy)]/70 to-transparent" />
        </div>
        <div className="relative container py-20">
          <div className="max-w-2xl">
            <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <span className="section-number text-[var(--gold)]">Studio Legale · Trieste</span>
            </div>
            <h1 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Difesa penale<br />
              <em className="font-normal text-[var(--gold-light)]">a tutto campo.</em>
            </h1>
            <p className="text-white/75 text-lg leading-relaxed mb-10 font-['DM_Sans'] max-w-xl animate-fade-in-up" style={{ animationDelay: "0.35s" }}>
              Avv. Antonio Cattarini — penalista con visione interdisciplinare e profilo internazionale.
              Difesa di imputati e vittime, MAE, estradizione, criminalità organizzata e penale d'impresa.
              Iscritto all'Ordine degli Avvocati di Trieste.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              <Link href="/contatti"><span className="btn-gold">Richiedi una Consulenza<ArrowRight size={15} /></span></Link>
              <Link href="/chi-sono"><span className="btn-outline border-white/40 text-white hover:bg-white hover:text-[var(--navy)]">Chi Sono</span></Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-sm border-t border-white/10">
          <div className="container py-5">
            <div className="grid grid-cols-3 gap-4 text-center">
              {[{ val: "Penalista", label: "Specializzazione Esclusiva" }, { val: "MAE & Estradizione", label: "Profilo Internazionale" }, { val: "Trieste", label: "Sede dello Studio" }].map((s) => (
                <div key={s.label}>
                  <div className="font-['Cormorant_Garamond'] text-xl md:text-2xl font-semibold text-white">{s.val}</div>
                  <div className="text-[0.65rem] tracking-widest uppercase text-white/50 font-['DM_Sans'] mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeSection>
              <div className="relative">
                <img src={PORTRAIT_IMG} alt="Avv. Antonio Cattarini" className="w-full max-w-sm mx-auto lg:mx-0 object-cover" style={{ aspectRatio: "3/4" }} />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-[var(--gold)]/30 hidden lg:block" />
                <div className="absolute -top-4 -left-4 w-16 h-16 border border-[var(--gold)]/20 hidden lg:block" />
              </div>
            </FadeSection>
            <FadeSection delay={0.15}>
              <span className="section-number">I · Presentazione</span>
              <div className="gold-line" />
              <h2 className="section-title mb-6">Un penalista con una visione,<br /><em className="font-normal">non solo un difensore.</em></h2>
              <p className="text-[var(--navy)]/70 leading-relaxed mb-5 font-['DM_Sans']">
                L'Avv. Antonio Cattarini è iscritto all'Ordine degli Avvocati di Trieste e dedica
                la propria attività esclusivamente al diritto penale in tutte le sue sfaccettature.
                Penalista nell'animo, assiste imputati e vittime nei processi penali con rigore,
                strategia e piena dedizione al caso.
              </p>
              <p className="text-[var(--navy)]/70 leading-relaxed mb-8 font-['DM_Sans']">
                Parallelamente alla pratica giudiziale, l'Avv. Cattarini si occupa di innovazione
                e legal design all'interno dello studio, portando nella professione forense strumenti
                di comunicazione giuridica moderni ed efficaci. La sua competenza abbraccia anche
                il diritto penale applicato ad ambiente, sanità, impresa, pubblica amministrazione
                e lavoro.
              </p>
              <div className="quote-gold mb-8">
                "Il diritto penale non è solo aule di tribunale: è innovazione, comunicazione
                e una visione interdisciplinare che abbraccia ogni ambito della vita."
              </div>
              <Link href="/chi-sono"><span className="btn-outline">Scopri il mio percorso<ChevronRight size={15} /></span></Link>
            </FadeSection>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 section-warm">
        <div className="container">
          <FadeSection className="text-center mb-14">
            <span className="section-number">II · Competenze</span>
            <div className="gold-line mx-auto" />
            <h2 className="section-title mb-4">Aree di Attività</h2>
            <p className="text-[var(--navy)]/60 max-w-xl mx-auto font-['DM_Sans']">
              Difesa penale a tutto campo: dal processo ordinario ai procedimenti internazionali,
              dal penale d'impresa alla criminalità organizzata.
            </p>
          </FadeSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aree.map((area, i) => (
              <FadeSection key={area.title} delay={i * 0.1}>
                <Link href={area.href}>
                  <div className="practice-card h-full cursor-pointer">
                    <div className="text-[var(--gold)] mb-4">{area.icon}</div>
                    <h3 className="font-['Cormorant_Garamond'] text-xl font-semibold text-[var(--navy)] mb-3">{area.title}</h3>
                    <p className="text-sm text-[var(--navy)]/60 leading-relaxed font-['DM_Sans'] mb-4">{area.desc}</p>
                    <span className="text-xs font-['DM_Sans'] font-medium tracking-widest uppercase text-[var(--gold-dark)] flex items-center gap-1">Approfondisci <ArrowRight size={11} /></span>
                  </div>
                </Link>
              </FadeSection>
            ))}
          </div>
          <FadeSection className="text-center mt-10">
            <Link href="/aree-di-attivita"><span className="btn-outline">Tutte le Aree di Pratica<ArrowRight size={15} /></span></Link>
          </FadeSection>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <FadeSection>
              <span className="section-number">III · Valore</span>
              <div className="gold-line" />
              <h2 className="section-title mb-6">Perché scegliere<br />questo studio</h2>
              <p className="text-[var(--navy)]/70 leading-relaxed font-['DM_Sans'] mb-8">
                Scegliere il proprio avvocato penalista è la decisione più importante che si possa
                prendere in un momento difficile. Ecco cosa distingue lo studio dell'Avv. Cattarini.
              </p>
              <img src={SCALES_IMG} alt="Giustizia" className="w-full max-w-xs object-cover" style={{ aspectRatio: "1/1" }} />
            </FadeSection>
            <FadeSection delay={0.15}>
              <div className="space-y-8 pt-4">
                {perche.map((item) => (
                  <div key={item.num} className="flex gap-5">
                    <span className="font-['Cormorant_Garamond'] text-3xl font-light text-[var(--gold)]/40 leading-none shrink-0 w-10">{item.num}</span>
                    <div>
                      <h3 className="font-['Cormorant_Garamond'] text-xl font-semibold text-[var(--navy)] mb-2">{item.title}</h3>
                      <p className="text-sm text-[var(--navy)]/65 leading-relaxed font-['DM_Sans']">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={PENALE_BG_IMG} alt="Diritto Penale Interdisciplinare" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[var(--navy)]/88" />
        </div>
        <div className="relative container">
          <div className="max-w-2xl">
            <FadeSection>
              <span className="section-number text-[var(--gold)]">IV · Specializzazione</span>
              <div className="gold-line" />
              <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-semibold text-white mb-6 leading-tight">
                Penale interdisciplinare:<br />
                <em className="font-normal text-[var(--gold-light)]">oltre i confini della tradizione.</em>
              </h2>
              <p className="text-white/70 leading-relaxed mb-6 font-['DM_Sans']">
                L'Avv. Cattarini ha approfondito in modo specifico il diritto penale applicato ad altri
                ambiti del diritto — una competenza che consente di affrontare con piena padronanza
                i procedimenti più complessi e trasversali, dove il penale si intreccia con impresa,
                enti pubblici, professionisti sanitari e realtà ambientali.
              </p>
              <p className="text-white/70 leading-relaxed mb-8 font-['DM_Sans']">
                Accanto alla difesa processuale, lo studio integra <strong className="text-white/90">innovazione
                e legal design</strong> nella comunicazione giuridica, per rendere la strategia difensiva
                più chiara e comprensibile al cliente in ogni fase del procedimento.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {["Penale Ambientale", "Penale Sanitario", "Penale d'Impresa", "Pubblica Amministrazione", "Diritto del Lavoro", "MAE", "Estradizione", "Criminalità Organizzata", "Legal Design"].map((tag) => (
                  <span key={tag} className="text-xs font-['DM_Sans'] tracking-wide px-3 py-1.5 border border-white/20 text-white/60">{tag}</span>
                ))}
              </div>
              <Link href="/aree-di-attivita"><span className="btn-gold">Scopri tutte le specializzazioni<ArrowRight size={15} /></span></Link>
            </FadeSection>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <FadeSection className="text-center mb-12">
              <span className="section-number">V · Esperienza</span>
              <div className="gold-line mx-auto" />
              <h2 className="section-title">Un caso, un risultato.</h2>
            </FadeSection>
            <FadeSection>
              <div className="border border-[var(--border)] p-8 md:p-12 relative">
                <div className="absolute top-0 left-8 transform -translate-y-1/2"><span className="badge-gold">Caso Seguito</span></div>
                <div className="flex items-start gap-4 mb-6">
                  <CheckCircle size={20} className="text-[var(--gold)] mt-1 shrink-0" />
                  <div>
                    <h3 className="font-['Cormorant_Garamond'] text-2xl font-semibold text-[var(--navy)] mb-3">Procedimento penale per reati ambientali in ambito industriale</h3>
                    <p className="text-[var(--navy)]/70 leading-relaxed font-['DM_Sans']">
                      Un imprenditore veniva indagato nell'ambito di un procedimento per reati ambientali
                      connessi alla gestione di rifiuti speciali. Grazie alla competenza specifica nel
                      diritto penale ambientale e a un'attività difensiva tecnica e documentale mirata,
                      l'Avv. Cattarini ha ottenuto la
                      <strong className="text-[var(--navy)]"> archiviazione del procedimento</strong>,
                      evitando al cliente il rinvio a giudizio.
                    </p>
                  </div>
                </div>
                <div className="pl-9">
                  <p className="text-xs font-['DM_Sans'] tracking-widest uppercase text-[var(--gold-dark)]">Risultato ottenuto: Archiviazione del procedimento</p>
                </div>
              </div>
            </FadeSection>
            <FadeSection delay={0.15} className="mt-6 text-center">
              <Link href="/casi-e-approccio"><span className="btn-outline">Scopri l'approccio difensivo<ArrowRight size={15} /></span></Link>
            </FadeSection>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 section-warm">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <FadeSection>
              <span className="section-number">VI · Testimonianza</span>
              <div className="gold-line mx-auto" />
              <div className="flex justify-center gap-1 mb-6">
                {[1,2,3,4,5].map((s) => <Star key={s} size={16} className="fill-[var(--gold)] text-[var(--gold)]" />)}
              </div>
              <blockquote className="font-['Cormorant_Garamond'] text-2xl md:text-3xl font-medium text-[var(--navy)] italic leading-relaxed mb-6">
                "Avvocato preparatissimo, preciso e sempre disponibile. Una difesa davvero seria."
              </blockquote>
              <p className="text-sm font-['DM_Sans'] font-medium tracking-widest uppercase text-[var(--gold-dark)]">— Cliente dello Studio</p>
            </FadeSection>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[var(--navy)]">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <FadeSection>
              <span className="section-number text-[var(--gold)]">VII · Contatto</span>
              <div className="gold-line mx-auto" />
              <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-semibold text-white mb-6 leading-tight">Hai bisogno di un penalista?</h2>
              <p className="text-white/65 leading-relaxed mb-10 font-['DM_Sans']">
                Il primo passo è il più importante. Contatta lo studio per una consulenza riservata:
                analizzeremo insieme la tua situazione e costruiremo la strategia difensiva più efficace.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contatti"><span className="btn-gold">Prenota un Appuntamento<ArrowRight size={15} /></span></Link>
                <Link href="/contatti"><span className="btn-outline border-white/30 text-white hover:bg-white hover:text-[var(--navy)]">Contatta lo Studio</span></Link>
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-[var(--border)]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <FadeSection>
              <div className="flex flex-col items-center gap-3">
                <MapPin size={20} className="text-[var(--gold)]" />
                <div>
                  <p className="font-['Cormorant_Garamond'] text-lg font-semibold text-[var(--navy)]">Sede</p>
                  <p className="text-sm text-[var(--navy)]/60 font-['DM_Sans']">Via Fabio Severo 38, Trieste (TS)</p>
                </div>
              </div>
            </FadeSection>
            <FadeSection delay={0.1}>
              <div className="flex flex-col items-center gap-3">
                <Scale size={20} className="text-[var(--gold)]" />
                <div>
                  <p className="font-['Cormorant_Garamond'] text-lg font-semibold text-[var(--navy)]">Ordine</p>
                  <p className="text-sm text-[var(--navy)]/60 font-['DM_Sans']">Ordine degli Avvocati di Trieste</p>
                </div>
              </div>
            </FadeSection>
            <FadeSection delay={0.2}>
              <div className="flex flex-col items-center gap-3">
                <Phone size={20} className="text-[var(--gold)]" />
                <div>
                  <p className="font-['Cormorant_Garamond'] text-lg font-semibold text-[var(--navy)]">Consulenza</p>
                  <Link href="/contatti">
                    <span className="text-sm text-[var(--gold-dark)] font-['DM_Sans'] font-medium cursor-pointer hover:underline">Richiedi un appuntamento →</span>
                  </Link>
                </div>
              </div>
            </FadeSection>
          </div>
        </div>
      </section>
    </main>
  );
}
