import { useState } from "react";
import { 
  Calendar, MapPin, ArrowRight, ShieldAlert, 
  UserCheck, User, Users, CheckCircle2, AlertTriangle, Info, Clock, Building,
  ExternalLink
} from "lucide-react";
import { DIAS_ITINERARIO } from "../data";

const getStopLinks = (stop: string, dayNum: number): { label: string; url: string }[] => {
  const lowercase = stop.toLowerCase();
  
  if (lowercase.includes("procuradoria") || lowercase.includes("pgr")) {
    return [{ label: "Procuradoria-Geral da República (PGR)", url: "https://www.mpf.mp.br/o-mpf/unidades/procuradoria-geral-da-republica-pgr" }];
  }
  if (lowercase.includes("instituto rio branco") || lowercase.includes("irbr")) {
    return [{ label: "Instituto Rio Branco (IRBr)", url: "https://www.gov.br/mre/pt-br/instituto-rio-branco" }];
  }
  if (lowercase.includes("memorial jk")) {
    return [{ label: "Memorial JK", url: "http://www.memorialjk.com.br/" }];
  }
  if (lowercase.includes("alvorada")) {
    return [{ label: "Palácio da Alvorada", url: "https://www.gov.br/planalto" }];
  }
  if (lowercase.includes("três poderes") || lowercase.includes("tres poderes")) {
    return [{ label: "Praça dos Três Poderes", url: "https://www.gov.br/iphan/pt-br/assuntos/praca-dos-tres-poderes" }];
  }
  if (lowercase.includes("catedral")) {
    return [{ label: "Catedral Metropolitana", url: "https://www.catedral.org.br" }];
  }
  if (lowercase.includes("itamaraty")) {
    return [{ label: "Itamaraty", url: "https://www.gov.br/mre" }];
  }
  if (lowercase.includes("stf") || lowercase.includes("supremo tribunal")) {
    return [{ label: "STF", url: "https://www.stf.jus.br" }];
  }
  if (lowercase.includes("oab") || lowercase.includes("ordem dos advogados")) {
    return [{ label: "Conselho Federal da OAB", url: "https://www.oab.org.br" }];
  }
  if (lowercase.includes("tse")) {
    return [{ label: "TSE", url: "https://www.tse.jus.br" }];
  }
  if (lowercase.includes("câmara") || lowercase.includes("camara")) {
    return [{ label: "Câmara dos Deputados", url: "https://www.camara.leg.br" }];
  }
  if (lowercase.includes("senado")) {
    return [{ label: "Senado Federal", url: "https://www.senado.leg.br" }];
  }
  if (lowercase.includes("congresso nacional") && !lowercase.includes("almoço") && !lowercase.includes("almoco")) {
    return [{ label: "Congresso Nacional", url: "https://www.congressonacional.leg.br" }];
  }
  if (lowercase.includes("tia zélia") || lowercase.includes("tia zelia")) {
    return [{ label: "Almoço no Tia Zélia", url: "https://www.instagram.com/tiazeliarestaurante" }];
  }
  if (lowercase.includes("hotel")) {
    return [{ label: "Bay Park Hotel", url: "https://www.baypark.com.br" }];
  }
  if (lowercase.includes("aeroporto")) {
    if (dayNum === 1) {
      return [
        { label: "Aeroporto do Galeão (GIG)", url: "https://www.google.com/maps/search/Aeroporto%20Internacional%20do%20Rio%20de%20Janeiro%20-%20Antonio%20Carlos%20Jobim,Estr.%20do%20Gale%C3%A3o,%206593,Rio%20de%20Janeiro,%20BRASIL" },
        { label: "Aeroporto de Brasília (BSB)", url: "https://maps.app.goo.gl/Ws9ozJ1qN7tPa3tz7?g_st=iw" }
      ];
    }
    if (dayNum === 3) {
      return [
        { label: "Aeroporto de Brasília (BSB)", url: "https://maps.app.goo.gl/Ws9ozJ1qN7tPa3tz7?g_st=iw" },
        { label: "Aeroporto do Galeão (GIG)", url: "https://www.google.com/maps/search/Aeroporto%20Internacional%20do%20Rio%20de%20Janeiro%20-%20Antonio%20Carlos%20Jobim,Estr.%20do%20Gale%C3%A3o,%206593,Rio%20de%20Janeiro,%20BRASIL" }
      ];
    }
    return [
      { label: "Aeroporto de Brasília (BSB)", url: "https://maps.app.goo.gl/Ws9ozJ1qN7tPa3tz7?g_st=iw" }
    ];
  }
  return [];
};

const matchSearch = (text: string, query: string) => {
  if (!query) return true;
  const normText = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const normQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return normText.includes(normQuery);
};

const highlightText = (text: string, query: string) => {
  if (!query) return <span>{text}</span>;
  const normText = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const normQuery = query.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const index = normText.toLowerCase().indexOf(normQuery.toLowerCase());
  
  if (index === -1) return <span>{text}</span>;
  
  const originalLength = query.length;
  const prefix = text.substring(0, index);
  const match = text.substring(index, index + originalLength);
  const suffix = text.substring(index + originalLength);
  
  return (
    <span>
      {prefix}
      <mark className="bg-yellow-100 text-stone-900 px-0.5 rounded font-semibold">{match}</mark>
      {suffix}
    </span>
  );
};

interface ItineraryDayProps {
  dayNum: number;
  searchQuery?: string;
}

export default function ItineraryDay({ dayNum, searchQuery = "" }: ItineraryDayProps) {
  const dayData = DIAS_ITINERARIO.find(d => d.dayNum === dayNum);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  if (!dayData) {
    return <div className="text-center py-8 text-stone-500">Dia não encontrado.</div>;
  }

  // Define some custom icons for stops to make it visually interesting
  const getStopIcon = (stop: string) => {
    const lowercase = stop.toLowerCase();
    if (lowercase.includes("aeroporto") || lowercase.includes("retorno")) return "✈️";
    if (lowercase.includes("hotel")) return "🏨";
    if (lowercase.includes("almoço")) return "🍽️";
    if (lowercase.includes("alvorada")) return "🏛️";
    if (lowercase.includes("três poderes") || lowercase.includes("stf") || lowercase.includes("tse")) return "⚖️";
    if (lowercase.includes("lúcio costa") || lowercase.includes("lucio costa")) return "🏛️";
    if (lowercase.includes("congresso")) return "🏛️";
    if (lowercase.includes("itamaraty")) return "🏢";
    if (lowercase.includes("catedral")) return "⛪";
    if (lowercase.includes("oab")) return "💼";
    return "📍";
  };

  return (
    <div className="space-y-6" id={`itinerary-day-${dayNum}`}>
      
      {/* Header Info Block */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-1.5 bg-[#005C8A]" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2">
            <span className="bg-[#005C8A] text-white text-xs font-bold px-2.5 py-1 rounded-md">
              DIA {dayData.dayNum}
            </span>
            <span className="text-stone-400 font-bold">•</span>
            <span className="text-stone-600 text-xs font-bold tracking-wider uppercase flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
              {dayData.date}
            </span>
          </div>

          <span className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#D4AF37]/10 text-[#a3801f] border border-[#D4AF37]/25 w-fit">
            Traje: {dayData.trajeLabel}
          </span>
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-[#0B2545] font-serif tracking-tight mb-2">
          {dayData.title}
        </h2>
        <p className="text-stone-600 text-sm leading-relaxed">
          {dayData.intro}
        </p>
      </div>

      {/* Special Day 3 Check-out alert */}
      {dayNum === 3 && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex gap-3 items-start shadow-sm">
          <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-red-800 text-xs uppercase tracking-wider">Atenção ao Check-out</h4>
            <p className="text-red-700 text-xs leading-relaxed mt-0.5">
              Hoje faremos o check-out definitivo do hotel pela manhã. Suas malas de 10kg seguirão no ônibus do grupo para o aeroporto. Não retornaremos ao hotel! Mantenha casaco, documentos e medicamentos na sua mochila de mão.
            </p>
          </div>
        </div>
      )}

      {/* Interactive Timeline & Program */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Building className="w-5 h-5 text-[#005C8A]" />
          <h3 className="font-bold text-stone-800 text-base">Programação do Dia</h3>
        </div>

        <p className="text-xs text-stone-400 mb-4">
          Toque em qualquer parada para destacar e ver detalhes:
        </p>

        {/* Desktop timeline horizontal representation */}
        <div className="hidden md:flex items-center justify-between gap-2 overflow-x-auto pb-4 pt-2 px-1">
          {dayData.schedule.map((stop, idx) => {
            const links = getStopLinks(stop, dayNum);
            const hasLinks = links.length > 0;
            const isSelected = activeStep === idx;
            return (
              <div key={idx} className="flex items-center flex-1 last:flex-none">
                <button
                  onClick={() => {
                    setActiveStep(isSelected ? null : idx);
                    if (links.length === 1) {
                      window.open(links[0].url, "_blank");
                    }
                  }}
                  className={`flex flex-col items-center text-center p-3 rounded-xl border transition-all cursor-pointer w-full max-w-[130px] relative ${
                    isSelected 
                      ? "bg-[#0B2545] border-[#0B2545] text-white shadow-md scale-105" 
                      : "bg-[#FCFBF9] border-stone-200 text-stone-700 hover:border-stone-300"
                  }`}
                >
                  {hasLinks && (
                    <span className="absolute top-1 right-1 text-[8px] bg-sky-50 text-sky-600 border border-sky-100/50 px-1 rounded font-bold scale-90">
                      Site ↗
                    </span>
                  )}
                  <span className="text-2xl mb-1">{getStopIcon(stop)}</span>
                  <span className="text-[10px] font-bold block truncate w-full" title={stop}>
                    {highlightText(stop, searchQuery)}
                  </span>
                  <span className={`text-[8px] mt-1 uppercase tracking-wider font-bold ${isSelected ? "text-[#D4AF37]" : "text-stone-400"}`}>
                    Passo {idx + 1}
                  </span>
                </button>
                
                {idx < dayData.schedule.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-stone-300 shrink-0 mx-1" />
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile vertical list representation */}
        <div className="md:hidden space-y-3">
          {dayData.schedule.map((stop, idx) => {
            const isActive = activeStep === idx;
            const links = getStopLinks(stop, dayNum);
            const hasLinks = links.length > 0;
            return (
              <button
                key={idx}
                onClick={() => {
                  setActiveStep(isActive ? null : idx);
                  if (links.length === 1) {
                    window.open(links[0].url, "_blank");
                  }
                }}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all text-left ${
                  isActive
                    ? "bg-[#0B2545] border-[#0B2545] text-white shadow-md"
                    : "bg-[#FCFBF9] border-stone-150 text-stone-700 hover:border-stone-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl bg-white/10 p-1.5 rounded-lg shrink-0">
                    {getStopIcon(stop)}
                  </span>
                  <div>
                    <div className={`text-[10px] font-bold ${isActive ? "text-[#D4AF37]" : "text-stone-400"}`}>
                      PARADA {idx + 1}
                    </div>
                    <div className="text-sm font-bold leading-tight">{highlightText(stop, searchQuery)}</div>
                  </div>
                </div>
                {hasLinks ? (
                  <div className={`text-[10px] font-bold uppercase px-2 py-1 rounded flex items-center gap-1 ${
                    isActive ? "text-[#D4AF37] bg-white/15" : "text-sky-600 bg-sky-50 border border-sky-100"
                  }`}>
                    {links.length === 1 ? "Ver ↗" : "Opções ▾"}
                  </div>
                ) : (
                  isActive ? (
                    <div className="text-[10px] font-bold uppercase text-white">
                      Selecionado
                    </div>
                  ) : null
                )}
              </button>
            );
          })}
        </div>

        {/* Selected stop details and links */}
        {activeStep !== null && (() => {
          const stop = dayData.schedule[activeStep];
          const links = getStopLinks(stop, dayNum);
          return (
            <div className="mt-4 p-4 rounded-xl border border-stone-150 bg-stone-50/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fadeIn">
              <div className="flex items-center gap-3">
                <span className="text-2xl bg-white p-2 rounded-lg shadow-sm border border-stone-100 shrink-0">
                  {getStopIcon(stop)}
                </span>
                <div>
                  <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                    Informações da Parada {activeStep + 1}
                  </div>
                  <h4 className="font-bold text-stone-850 text-sm">{stop}</h4>
                </div>
              </div>
              
              {links.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {links.map((link, lIdx) => (
                    <a
                      key={lIdx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#005C8A] hover:bg-[#004a70] text-white text-[11px] font-extrabold rounded-lg shadow-sm hover:shadow active:scale-95 transition-all"
                    >
                      <span className="truncate">{link.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  ))}
                </div>
              ) : (
                <span className="text-xs text-stone-400 italic">
                  Esta parada faz parte do nosso roteiro oficial.
                </span>
              )}
            </div>
          );
        })()}
      </div>

      {/* Traje do Dia - Detailed Grid */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <UserCheck className="w-5 h-5 text-[#005C8A]" />
          <h3 className="font-bold text-stone-800 text-base">
            Traje do Dia: <span className="text-[#005C8A] font-extrabold capitalize">{dayData.trajeLabel}</span>
          </h3>
        </div>

        {/* For Day 2, show explanation banner about the transition to TSE */}
        {dayNum === 2 && (
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-5 flex gap-2.5 items-start">
            <Info className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="text-stone-700 text-xs leading-relaxed">
              <strong>Importante (Transição):</strong> Durante o dia faremos as visitas sem paletó e gravata (homens) e com calçados mais confortáveis (tênis limpo para todos). <strong>Antes de entrar no TSE</strong>, todos devem colocar o paletó/gravata e calçar sapato social.
            </p>
          </div>
        )}

        {/* Main Columns: Men vs Women */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Homens Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
              <User className="w-4 h-4 text-sky-600" />
              <h4 className="font-bold text-stone-700 text-sm">HOMENS</h4>
            </div>

            {/* If Day 2, split into DURING THE DAY vs BEFORE ENTRANCE */}
            {dayNum === 2 ? (
              <div className="space-y-4 text-xs md:text-sm">
                <div>
                  <span className="text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-100 block mb-2 w-fit">
                    Durante o Dia
                  </span>
                  {(() => {
                    const filtered = (dayData as any).duranteDia.men.filter((item: string) => matchSearch(item, searchQuery));
                    if (filtered.length === 0) return <p className="text-stone-400 text-xs italic">Nenhum correspondente</p>;
                    return (
                      <ul className="space-y-1.5 pl-3 list-disc text-stone-600">
                        {filtered.map((item: string, idx: number) => (
                          <li key={idx}>{highlightText(item, searchQuery)}</li>
                        ))}
                      </ul>
                    );
                  })()}
                </div>
                <div>
                  <span className="text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100 block mb-2 w-fit">
                    Antes da entrada no TSE
                  </span>
                  {(() => {
                    const filtered = (dayData as any).antesEntrada.men.filter((item: string) => matchSearch(item, searchQuery));
                    if (filtered.length === 0) return <p className="text-stone-400 text-xs italic">Nenhum correspondente</p>;
                    return (
                      <ul className="space-y-1.5 pl-3 list-disc text-stone-700 font-medium">
                        {filtered.map((item: string, idx: number) => (
                          <li key={idx} className="text-[#0B2545]">{highlightText(item, searchQuery)}</li>
                        ))}
                      </ul>
                    );
                  })()}
                </div>
              </div>
            ) : (
              (() => {
                const filtered = dayData.clothes.men.filter(item => matchSearch(item, searchQuery));
                if (filtered.length === 0) return <p className="text-stone-400 text-xs italic">Nenhum traje correspondente</p>;
                return (
                  <ul className="space-y-2 text-xs md:text-sm pl-3 list-disc text-stone-600 leading-relaxed">
                    {filtered.map((item, idx) => (
                      <li key={idx}>{highlightText(item, searchQuery)}</li>
                    ))}
                  </ul>
                );
              })()
            )}
          </div>

          {/* Mulheres Column */}
          <div className="space-y-4 border-t md:border-t-0 md:border-l border-stone-100 pt-4 md:pt-0 md:pl-6">
            <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
              <User className="w-4 h-4 text-pink-600" />
              <h4 className="font-bold text-stone-700 text-sm">MULHERES</h4>
            </div>

            {/* If Day 2, split into DURING THE DAY vs BEFORE ENTRANCE */}
            {dayNum === 2 ? (
              <div className="space-y-4 text-xs md:text-sm">
                <div>
                  <span className="text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded bg-pink-50 text-pink-700 border border-pink-100 block mb-2 w-fit">
                    Durante o Dia
                  </span>
                  {(() => {
                    const filtered = (dayData as any).duranteDia.women.filter((item: string) => matchSearch(item, searchQuery));
                    if (filtered.length === 0) return <p className="text-stone-400 text-xs italic">Nenhum correspondente</p>;
                    return (
                      <ul className="space-y-1.5 pl-3 list-disc text-stone-600">
                        {filtered.map((item: string, idx: number) => (
                          <li key={idx}>{highlightText(item, searchQuery)}</li>
                        ))}
                      </ul>
                    );
                  })()}
                </div>
                <div>
                  <span className="text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded bg-pink-100 text-pink-800 border border-pink-200 block mb-2 w-fit">
                    Antes da entrada no TSE
                  </span>
                  {(() => {
                    const filtered = (dayData as any).antesEntrada.women.filter((item: string) => matchSearch(item, searchQuery));
                    if (filtered.length === 0) return <p className="text-stone-400 text-xs italic">Nenhum correspondente</p>;
                    return (
                      <ul className="space-y-1.5 pl-3 list-disc text-stone-700 font-medium">
                        {filtered.map((item: string, idx: number) => (
                          <li key={idx} className="text-[#0B2545]">{highlightText(item, searchQuery)}</li>
                        ))}
                      </ul>
                    );
                  })()}
                </div>
              </div>
            ) : (
              (() => {
                const filtered = dayData.clothes.women.filter(item => matchSearch(item, searchQuery));
                if (filtered.length === 0) return <p className="text-stone-400 text-xs italic">Nenhum traje correspondente</p>;
                return (
                  <ul className="space-y-2 text-xs md:text-sm pl-3 list-disc text-stone-600 leading-relaxed">
                    {filtered.map((item, idx) => (
                      <li key={idx}>{highlightText(item, searchQuery)}</li>
                    ))}
                  </ul>
                );
              })()
            )}
          </div>

        </div>

        {/* Day 3 Specific "PARA TODOS" note list */}
        {dayNum === 3 && dayData.paraTodos && (
          <div className="mt-5 pt-4 border-t border-stone-100 bg-[#FCFBF9] p-3 rounded-xl border border-stone-150">
            <h5 className="font-bold text-xs text-stone-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#7A9A5F]" />
              Para Todos
            </h5>
            {(() => {
              const filtered = dayData.paraTodos.filter(item => matchSearch(item, searchQuery));
              if (filtered.length === 0) return <p className="text-stone-400 text-xs italic">Nenhum correspondente</p>;
              return (
                <ul className="space-y-2 text-xs text-stone-600 pl-3 list-disc">
                  {filtered.map((item, idx) => (
                    <li key={idx}>{highlightText(item, searchQuery)}</li>
                  ))}
                </ul>
              );
            })()}
          </div>
        )}
      </div>

      {/* Critical Warnings / Attention Panel */}
      <div className="bg-[#FCFBF9] border border-amber-200 rounded-2xl p-5 md:p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-1.5 bg-[#D4AF37]" />
        
        <div className="flex gap-3 items-start">
          <AlertTriangle className="w-5.5 h-5.5 text-[#D4AF37] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-[#a3801f] text-sm uppercase tracking-wider mb-1.5">
              ATENÇÃO PARA ESTE DIA
            </h3>
            <p className="text-stone-700 text-xs md:text-sm leading-relaxed font-medium">
              {dayData.attention}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
