/*
 * AREE DI ATTIVITÀ – Avv. Antonio Cattarini
 * Design: Minimalismo Nordico Istituzionale
 */

import { Link } from "wouter";
import { ArrowRight, Scale, Globe, Gavel, Briefcase, FileText, Building, Leaf, Heart, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function FadeSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(18px)", transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s` }}>
      {children}
    </div>
  );
}

const areePrincipali = [
  {
    icon: <Scale size={24} />,
    title: "Diritto Penale",
    desc: "Assistenza e difesa in ogni fase del procedimento penale: dalle indagini preliminari all'udienza preliminare, dal dibattimento di primo grado fino ai giudizi di impugnazione e alla Cassazione. Difesa sia degli imputati sia delle vittime di reato, con piena padronanza delle tecniche difensive processuali.",
    tags: ["Difesa penale", "Indagini preliminari", "Cassazione", "Difesa vittime"],
    href: "/aree-di-attivita",
  },
  {
    icon: <Globe size={24} />,
    title: "MAE & Estradizione",
    desc: "Assistenza specializzata in procedimenti di mandato d'arresto europeo (MAE) ed estradizione. Difesa nelle procedure di consegna tra Stati membri dell'UE e nei procedimenti estradizionali internazionali, con piena conoscenza delle convenzioni e della normativa sovranazionale applicabile.",
    tags: ["Mandato d'Arresto Europeo", "Estradizione", "Diritto internazionale penale", "Cooperazione giudiziaria"],
    href: "/aree-di-attivita",
  },
  {
    icon: <Gavel size={24} />,
    title: "Criminalità Organizzata",
    desc: "Difesa in procedimenti per reati associativi e criminalità organizzata, inclusi i procedimenti per associazione per delinquere, associazione di tipo mafioso e reati-fine connessi. Esperienza nei processi di maggiore complessità istruttoria e dibattimentale.",
    tags: ["Associazione per delinquere", "Reati associativi", "Procedimenti complessi", "Misure di prevenzione"],
    href: "/aree-di-attivita",
  },
];

const areeSecondarie = [
  { icon: <Briefcase size={18} />, title: "Penale d'Impresa", desc: "Reati societari, fallimentari, fiscali e finanziari. Difesa di amministratori, manager e professionisti." },
  { icon: <Leaf size={18} />, title: "Penale Ambientale", desc: "Reati ambientali, gestione illecita di rifiuti, inquinamento. Difesa di imprese e privati." },
  { icon: <Heart size={18} />, title: "Penale Sanitario", desc: "Responsabilità penale medica, colpa professionale, reati in ambito sanitario." },
  { icon: <Building size={18} />, title: "Penale della P.A.", desc: "Corruzione, abuso d'ufficio, concussione e reati contro la pubblica amministrazione." },
  { icon: <Users size={18} />, title: "Penale del Lavoro", desc: "Reati in materia di sicurezza sul lavoro, infortuni, violazioni normative lavoristiche." },
  { icon: <FileText size={18} />, title: "Legal Design", desc: "Comunicazione giuridica innovativa. Documenti difensivi chiari, visualizzati e comprensibili." },
  { icon: <Scale size={18} />, title: "Misure Cautelari", desc: "Istanze di revoca, sostituzione e riesame delle misure cautelari personali e reali." },
  { icon: <Globe size={18} />, title: "Diritto Penitenziario", desc: "Misure alternative alla detenzione, permessi, liberazione anticipata e magistratura di sorveglianza." },
  { icon: <Gavel size={18} />, title: "Riti Alternativi", desc: "Patteggiamento, rito abbreviato, messa alla prova. Strategia processuale ottimizzata." },
];

export default function AreeDiAttivita() {
  return (
    <main>
      <section className="py-16 md:py-20 bg-[var(--navy)]">
        <div className="container">
          <span className="section-number text-[var(--gold)]">Aree di Attività</span>
          <h1 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-semibold text-white leading-tight max-w-2xl">
            Difesa penale a tutto campo, costruita sull'esperienza.
          </h1>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="container">
          <FadeSection className="mb-14">
            <span className="section-number">I · Specializzazioni</span>
            <div className="gold-line" />
            <h2 className="section-title max-w-xl">Le aree di maggiore specializzazione</h2>
          </FadeSection>
          <div className="space-y-8">
            {areePrincipali.map((area, i) => (
              <FadeSection key={area.title} delay={i * 0.1}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-[var(--border)] overflow-hidden group hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-[var(--navy)] p-8 flex flex-col justify-between">
                    <div>
                      <div className="text-[var(--gold)] mb-4">{area.icon}</div>
                      <h3 className="font-['Cormorant_Garamond'] text-2xl font-semibold text-white mb-3">{area.title}</h3>
                    </div>
                    <Link href={area.href}>
                      <span className="text-xs font-['DM_Sans'] font-medium tracking-widest uppercase text-[var(--gold)] flex items-center gap-1 mt-4 cursor-pointer">
                        Approfondisci <ArrowRight size={11} />
                      </span>
                    </Link>
                  </div>
                  <div className="lg:col-span-2 p-8 bg-white">
                    <p className="text-[var(--navy)]/70 leading-relaxed font-['DM_Sans'] mb-5">{area.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {area.tags.map((tag) => <span key={tag} className="badge-gold">{tag}</span>)}
                    </div>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 section-warm">
        <div className="container">
          <FadeSection className="mb-12">
            <span className="section-number">II · Ulteriori Ambiti</span>
            <div className="gold-line" />
            <h2 className="section-title max-w-lg">Ulteriori aree di pratica</h2>
            <p className="text-[var(--navy)]/60 mt-3 font-['DM_Sans'] max-w-xl">
              Il diritto penale si interseca con ogni ambito della vita professionale e personale.
              Lo studio offre assistenza specializzata in tutti i settori rilevanti.
            </p>
          </FadeSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {areeSecondarie.map((area, i) => (
              <FadeSection key={area.title} delay={(i % 6) * 0.06}>
                <div className="practice-card flex items-start gap-4">
                  <div className="text-[var(--gold)] mt-0.5 shrink-0">{area.icon}</div>
                  <div>
                    <h3 className="font-['Cormorant_Garamond'] text-lg font-semibold text-[var(--navy)] mb-1">{area.title}</h3>
                    <p className="text-sm text-[var(--navy)]/60 font-['DM_Sans']">{area.desc}</p>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container max-w-3xl">
          <FadeSection>
            <div className="border-l-2 border-[var(--gold)] pl-8">
              <span className="section-number">III · Innovazione</span>
              <h2 className="font-['Cormorant_Garamond'] text-3xl font-semibold text-[var(--navy)] mb-4">Legal Design</h2>
              <p className="text-[var(--navy)]/70 leading-relaxed font-['DM_Sans'] mb-4">
                L'Avv. Cattarini integra nella propria pratica il <strong>legal design</strong> e strumenti
                di comunicazione giuridica innovativa. Atti difensivi, memorie e documenti processuali
                vengono strutturati in modo chiaro, visivo e comprensibile, migliorando la qualità
                della comunicazione con il cliente e con il giudice.
              </p>
              <p className="text-sm text-[var(--navy)]/55 font-['DM_Sans']">
                Un approccio moderno alla professione forense, che unisce rigore giuridico e chiarezza comunicativa.
              </p>
            </div>
          </FadeSection>
        </div>
      </section>

      <section className="py-16 bg-[var(--navy)]">
        <div className="container text-center">
          <FadeSection>
            <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-semibold text-white mb-4">Non trovi la tua situazione?</h2>
            <p className="text-white/60 mb-8 font-['DM_Sans'] max-w-lg mx-auto">
              Contattaci per una prima valutazione. Analizzeremo il tuo caso e ti indicheremo il percorso più adatto.
            </p>
            <Link href="/contatti"><span className="btn-gold">Contatta lo Studio<ArrowRight size={15} /></span></Link>
          </FadeSection>
        </div>
      </section>
    </main>
  );
}
