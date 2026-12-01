import { useState, useEffect } from "react";
import { 
  Briefcase, Backpack, Heart, AlertTriangle, 
  HelpCircle, Sparkles, CheckSquare, Square, CheckCircle2, RefreshCw 
} from "lucide-react";
import { BAGAGEM_INFO } from "../data";

interface PackingListProps {
  searchQuery?: string;
}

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

export default function PackingList({ searchQuery = "" }: PackingListProps) {
  // We'll create checklist keys for local storage
  const [packedItems, setPackedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem("bsb_packed_items");
    if (saved) {
      try {
        setPackedItems(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const toggleItem = (key: string) => {
    const newState = { ...packedItems, [key]: !packedItems[key] };
    setPackedItems(newState);
    localStorage.setItem("bsb_packed_items", JSON.stringify(newState));
  };

  const resetPacking = () => {
    if (window.confirm("Deseja reiniciar todo o progresso da sua bagagem?")) {
      setPackedItems({});
      localStorage.removeItem("bsb_packed_items");
    }
  };

  // Combine all checkable items to compute percentage
  const sections = [
    { name: "Na Mochila", list: BAGAGEM_INFO.mochilaItens, prefix: "mochila_" },
    { name: "Leve com você", list: BAGAGEM_INFO.leveComVoce, prefix: "leve_" },
    { name: "Líquidos & Higiene", list: BAGAGEM_INFO.liquidos, prefix: "liquidos_" },
    { name: "Antes de fechar a mala", list: BAGAGEM_INFO.antesFechar, prefix: "antes_" }
  ];

  const totalItemsCount = sections.reduce((acc, sec) => acc + sec.list.length, 0);
  const packedCount = Object.keys(packedItems).filter(key => packedItems[key]).length;
  const percentage = Math.round((packedCount / totalItemsCount) * 100) || 0;

  return (
    <div className="space-y-6" id="packing-list-view">
      
      {/* Allowance Metric Banner */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <h2 className="text-lg md:text-xl font-bold text-[#0B2545] font-serif mb-4 flex items-center gap-2">
          <Briefcase className="w-5.5 h-5.5 text-[#005C8A]" />
          {BAGAGEM_INFO.franquia.titulo}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
          {/* Main text description */}
          <div className="md:col-span-2 space-y-3 text-stone-600 text-sm leading-relaxed">
            <p>{BAGAGEM_INFO.franquia.desc}</p>
            <p>{BAGAGEM_INFO.franquia.mochilaDesc}</p>
          </div>

          {/* Allowance Visual Metric */}
          <div className="bg-[#FCFBF9] border-2 border-dashed border-[#D4AF37]/50 rounded-2xl p-4 text-center space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#D4AF37] text-white text-[9px] font-bold px-2 py-0.5 rounded-bl">
              FRANQUIA
            </div>

            <div>
              <span className="text-xs text-stone-400 font-bold block uppercase tracking-wider">PESO MÁXIMO</span>
              <span className="text-2xl md:text-3xl font-black text-[#0B2545] font-mono block">
                {BAGAGEM_INFO.franquia.peso}
              </span>
            </div>

            <div className="h-px bg-stone-150 w-3/4 mx-auto" />

            <div>
              <span className="text-xs text-stone-400 font-bold block uppercase tracking-wider">DIMENSÕES MÁXIMAS</span>
              <span className="text-base font-bold text-[#0B2545] block">
                {BAGAGEM_INFO.franquia.dimensoes}
              </span>
              <span className="text-[10px] text-stone-500 font-medium block leading-none">
                {BAGAGEM_INFO.franquia.dimensoesSub}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Checklist Interactive Packing Tracker */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="font-bold text-stone-850 text-base flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#00A3A6]" />
              Checklist de Bagagem do Estudante
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Marque os itens conforme for organizando para não esquecer nada!
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-stone-50 border border-stone-150 rounded-xl px-3 py-1.5 text-right shrink-0">
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Progresso</span>
              <span className="text-sm font-extrabold text-[#0B2545] font-mono">
                {packedCount} de {totalItemsCount} ({percentage}%)
              </span>
            </div>

            <button
              onClick={resetPacking}
              title="Resetar Checklist"
              className="p-2.5 rounded-xl border border-stone-200 text-stone-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-stone-100 rounded-full h-2 mb-6 overflow-hidden">
          <div 
            className="bg-[#00A3A6] h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Packing Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Section 1: Backpack items */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-1.5 border-b border-stone-100">
              <Backpack className="w-4 h-4 text-orange-500" />
              <h4 className="font-bold text-stone-750 text-sm">Na Mochila ou Bolsa Pessoal</h4>
            </div>
            
            <div className="space-y-2">
              {(() => {
                const filtered = BAGAGEM_INFO.mochilaItens.filter(item => matchSearch(item, searchQuery));
                if (filtered.length === 0) return <p className="text-stone-400 text-xs italic py-2">Nenhum item correspondente</p>;
                return filtered.map((item, idx) => {
                  const originalIdx = BAGAGEM_INFO.mochilaItens.indexOf(item);
                  const key = `mochila_${originalIdx}`;
                  const isChecked = !!packedItems[key];
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleItem(key)}
                      className={`w-full flex items-start gap-3 p-3 rounded-xl text-left border transition-all ${
                        isChecked
                          ? "bg-[#00A3A6]/5 border-[#00A3A6]/15 text-stone-500"
                          : "bg-[#FCFBF9] border-stone-100 text-stone-700 hover:border-stone-200"
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4.5 h-4.5 text-[#00A3A6] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4.5 h-4.5 text-stone-300 shrink-0 mt-0.5" />
                      )}
                      <span className={`text-xs md:text-sm ${isChecked ? "line-through opacity-75" : "font-medium"}`}>
                        {highlightText(item, searchQuery)}
                      </span>
                    </button>
                  );
                });
              })()}
            </div>
          </div>

          {/* Section 2: Essential items */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-1.5 border-b border-stone-100">
              <Heart className="w-4 h-4 text-red-500" />
              <h4 className="font-bold text-stone-750 text-sm">LEVE COM VOCÊ (Não Despachar)</h4>
            </div>

            <div className="space-y-2">
              {(() => {
                const filtered = BAGAGEM_INFO.leveComVoce.filter(item => matchSearch(item, searchQuery));
                if (filtered.length === 0) return <p className="text-stone-400 text-xs italic py-2">Nenhum item correspondente</p>;
                return filtered.map((item, idx) => {
                  const originalIdx = BAGAGEM_INFO.leveComVoce.indexOf(item);
                  const key = `leve_${originalIdx}`;
                  const isChecked = !!packedItems[key];
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleItem(key)}
                      className={`w-full flex items-start gap-3 p-3 rounded-xl text-left border transition-all ${
                        isChecked
                          ? "bg-[#00A3A6]/5 border-[#00A3A6]/15 text-stone-500"
                          : "bg-red-50/25 border-red-100/50 text-stone-700 hover:border-red-200"
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4.5 h-4.5 text-[#00A3A6] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4.5 h-4.5 text-red-300 shrink-0 mt-0.5" />
                      )}
                      <span className={`text-xs md:text-sm ${isChecked ? "line-through opacity-75" : "font-bold text-[#0B2545]"}`}>
                        {highlightText(item, searchQuery)}
                      </span>
                    </button>
                  );
                });
              })()}
            </div>
          </div>

          {/* Section 3: Liquids and Cosmetic constraints */}
          <div className="space-y-4 md:border-t border-stone-100 md:pt-4">
            <div className="flex items-center gap-2 pb-1.5 border-b border-stone-100">
              <Sparkles className="w-4 h-4 text-[#005C8A]" />
              <h4 className="font-bold text-stone-750 text-sm">Líquidos e Produtos de Higiene</h4>
            </div>

            <div className="space-y-2">
              {(() => {
                const filtered = BAGAGEM_INFO.liquidos.filter(item => matchSearch(item, searchQuery));
                if (filtered.length === 0) return <p className="text-stone-400 text-xs italic py-2">Nenhum item correspondente</p>;
                return filtered.map((item, idx) => {
                  const originalIdx = BAGAGEM_INFO.liquidos.indexOf(item);
                  const key = `liquidos_${originalIdx}`;
                  const isChecked = !!packedItems[key];
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleItem(key)}
                      className={`w-full flex items-start gap-3 p-3 rounded-xl text-left border transition-all ${
                        isChecked
                          ? "bg-[#00A3A6]/5 border-[#00A3A6]/15 text-stone-500"
                          : "bg-[#FCFBF9] border-stone-100 text-stone-700 hover:border-stone-200"
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4.5 h-4.5 text-[#00A3A6] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4.5 h-4.5 text-stone-300 shrink-0 mt-0.5" />
                      )}
                      <span className={`text-xs md:text-sm ${isChecked ? "line-through opacity-75" : "font-medium"}`}>
                        {highlightText(item, searchQuery)}
                      </span>
                    </button>
                  );
                });
              })()}
            </div>
          </div>

          {/* Section 4: Before packing checklist */}
          <div className="space-y-4 md:border-t border-stone-100 md:pt-4">
            <div className="flex items-center gap-2 pb-1.5 border-b border-stone-100">
              <CheckCircle2 className="w-4 h-4 text-[#7A9A5F]" />
              <h4 className="font-bold text-stone-750 text-sm">Antes de Fechar a Mala de 10kg</h4>
            </div>

            <div className="space-y-2">
              {(() => {
                const filtered = BAGAGEM_INFO.antesFechar.filter(item => matchSearch(item, searchQuery));
                if (filtered.length === 0) return <p className="text-stone-400 text-xs italic py-2">Nenhum item correspondente</p>;
                return filtered.map((item, idx) => {
                  const originalIdx = BAGAGEM_INFO.antesFechar.indexOf(item);
                  const key = `antes_${originalIdx}`;
                  const isChecked = !!packedItems[key];
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleItem(key)}
                      className={`w-full flex items-start gap-3 p-3 rounded-xl text-left border transition-all ${
                        isChecked
                          ? "bg-[#00A3A6]/5 border-[#00A3A6]/15 text-stone-500"
                          : "bg-[#FCFBF9] border-stone-100 text-stone-700 hover:border-stone-200"
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4.5 h-4.5 text-[#00A3A6] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4.5 h-4.5 text-stone-300 shrink-0 mt-0.5" />
                      )}
                      <span className={`text-xs md:text-sm ${isChecked ? "line-through opacity-75" : "font-medium"}`}>
                        {highlightText(item, searchQuery)}
                      </span>
                    </button>
                  );
                });
              })()}
            </div>
          </div>

        </div>
      </div>

      {/* Critical Baggage Location Warning */}
      <div className="bg-red-50/50 border border-red-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex gap-3.5 items-start">
          <AlertTriangle className="w-5.5 h-5.5 text-red-500 shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-bold text-red-800 text-xs uppercase tracking-wider">Atenção Crítica de Segurança</h4>
            <div className="text-red-700 text-xs md:text-sm leading-relaxed whitespace-pre-line font-medium">
              {BAGAGEM_INFO.atencao}
            </div>
          </div>
        </div>
      </div>

      {/* Final voluntary luggage dispatch recommendation */}
      <div className="bg-[#FCFBF9] border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-1.5 bg-[#005C8A]" />
        <h4 className="font-bold text-stone-800 text-sm uppercase tracking-wider mb-2">Recomendação Final da Agência</h4>
        <p className="text-stone-700 text-xs md:text-sm leading-relaxed font-medium">
          {BAGAGEM_INFO.recomendacaoFinal}
        </p>
      </div>

    </div>
  );
}
