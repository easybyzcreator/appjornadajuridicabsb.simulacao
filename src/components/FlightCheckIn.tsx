import { useState, useEffect, ChangeEvent } from "react";
import { 
  Plane, PlaneTakeoff, Calendar, MapPin, CheckSquare, 
  Square, ShieldAlert, Sparkles, RefreshCw, ChevronRight, HelpCircle,
  Users, QrCode, Upload, FileText, Copy, Check, Maximize2, X, ZoomIn
} from "lucide-react";
import { EMBARQUE_INFO } from "../data";

interface FlightCheckInProps {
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

export default function FlightCheckIn({ searchQuery = "" }: FlightCheckInProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [qrCodeIda, setQrCodeIda] = useState<string | null>(null);
  const [qrCodeVolta, setQrCodeVolta] = useState<string | null>(null);
  const [copiedLoc, setCopiedLoc] = useState(false);
  const [previewImage, setPreviewImage] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("bsb_checkin_items");
    if (saved) {
      try {
        setCheckedItems(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }

    const savedIda = localStorage.getItem("bsb_qrcode_ida");
    if (savedIda) setQrCodeIda(savedIda);

    const savedVolta = localStorage.getItem("bsb_qrcode_volta");
    if (savedVolta) setQrCodeVolta(savedVolta);
  }, []);

  const toggleItem = (key: string) => {
    const newState = { ...checkedItems, [key]: !checkedItems[key] };
    setCheckedItems(newState);
    localStorage.setItem("bsb_checkin_items", JSON.stringify(newState));
  };

  const resetProgress = () => {
    if (window.confirm("Deseja redefinir os passos de embarque e check-in?")) {
      setCheckedItems({});
      localStorage.removeItem("bsb_checkin_items");
    }
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>, type: 'ida' | 'volta') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Por favor, selecione uma imagem de até 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (type === 'ida') {
        setQrCodeIda(dataUrl);
        localStorage.setItem("bsb_qrcode_ida", dataUrl);
      } else {
        setQrCodeVolta(dataUrl);
        localStorage.setItem("bsb_qrcode_volta", dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  const removeQrCode = (type: 'ida' | 'volta') => {
    if (type === 'ida') {
      setQrCodeIda(null);
      localStorage.removeItem("bsb_qrcode_ida");
    } else {
      setQrCodeVolta(null);
      localStorage.removeItem("bsb_qrcode_volta");
    }
  };

  const copyLocToClipboard = () => {
    navigator.clipboard.writeText(EMBARQUE_INFO.localizador);
    setCopiedLoc(true);
    setTimeout(() => setCopiedLoc(false), 2500);
  };

  const sections = [
    { title: "Antes de sair de casa", list: EMBARQUE_INFO.antesSairCasa, prefix: "antes_casa_" },
    { title: "No aeroporto", list: EMBARQUE_INFO.noAeroporto, prefix: "no_aeroporto_" },
    { title: "Durante o voo", list: EMBARQUE_INFO.duranteVoo, prefix: "durante_voo_" },
    { title: "Retorno ao Rio de Janeiro", list: EMBARQUE_INFO.retornoRio, prefix: "retorno_rio_" }
  ];

  const totalItemsCount = sections.reduce((acc, sec) => acc + sec.list.length, 0);
  const checkedCount = Object.keys(checkedItems).filter(key => checkedItems[key]).length;
  const percentage = Math.round((checkedCount / totalItemsCount) * 100) || 0;

  return (
    <div className="space-y-6" id="flight-checkin-view">
      
      {/* Intro Context Card */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <h2 className="text-lg md:text-xl font-bold text-[#0B2545] font-serif mb-3 flex items-center gap-2">
          <Plane className="w-5.5 h-5.5 text-[#005C8A] rotate-45" />
          Embarque | Check-in e Viagem Aérea
        </h2>
        <p className="text-stone-600 text-sm leading-relaxed">
          O voo de ida para Brasília será às 6h05. Como viajaremos em um grupo de aproximadamente 35 pessoas, todos deverão estar no terminal do <strong className="font-bold text-stone-900">Aeroporto Internacional do Galeão (GIG) às 3h da manhã de segunda-feira, 15 de novembro</strong>, com documento, bagagem e itens pessoais organizados. Chegar com antecedência é essencial para o check-in, o despacho das malas e a organização coletiva antes do embarque.
        </p>
      </div>

      {/* Localizador da Reserva Card */}
      <div className="bg-gradient-to-r from-[#0B2545] to-[#005C8A] rounded-2xl p-5 text-white shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-white/10 rounded-xl border border-white/20 shrink-0">
            <FileText className="w-6 h-6 text-[#D4AF37]" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-sky-200 block">
              Localizador da Reserva (Loc Cia - GOL)
            </span>
            <div className="text-2xl font-mono font-black tracking-widest text-white mt-0.5 flex items-center gap-2">
              {EMBARQUE_INFO.localizador}
            </div>
            <p className="text-[11px] text-sky-100/80 mt-0.5">
              Utilize este código para consultar a reserva ou fazer check-in no aplicativo da GOL
            </p>
          </div>
        </div>

        <button
          onClick={copyLocToClipboard}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-bold transition-all active:scale-95 cursor-pointer shrink-0"
        >
          {copiedLoc ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Copiado!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copiar Localizador</span>
            </>
          )}
        </button>
      </div>

      {/* Flight Cards Section - Real flight tickets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* Flight IDA */}
        <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 border border-orange-200 rounded-2xl p-5 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[#FF8200] text-white text-[10px] font-black px-3 py-1 rounded-bl-xl tracking-widest">
            {EMBARQUE_INFO.voos.ida.titulo}
          </div>

          <div className="flex items-center gap-2.5 mb-3">
            <span className="text-xs font-bold text-orange-800 bg-orange-200/50 px-2.5 py-0.5 rounded-full">
              {EMBARQUE_INFO.voos.ida.cia}
            </span>
            <span className="text-stone-400 text-xs">•</span>
            <span className="text-stone-600 text-xs font-bold">{EMBARQUE_INFO.voos.ida.data}</span>
          </div>

          <div className="flex items-center justify-between gap-4 mt-2">
            <div>
              <span className="text-2xl font-mono font-black text-[#0B2545] tracking-wider">GIG</span>
              <span className="text-[10px] text-stone-500 block uppercase font-bold tracking-wider">Rio / Galeão</span>
              <span className="text-xs font-bold text-[#0B2545] font-mono block mt-0.5">06h05</span>
            </div>

            <div className="flex-1 flex flex-col items-center px-4 relative">
              <div className="h-0.5 bg-orange-300 w-full absolute top-1/2 left-0 transform -translate-y-1/2 border-dashed" />
              <PlaneTakeoff className="w-5 h-5 text-[#FF8200] bg-orange-50 z-10 px-0.5" />
            </div>

            <div className="text-right">
              <span className="text-2xl font-mono font-black text-[#0B2545] tracking-wider">BSB</span>
              <span className="text-[10px] text-stone-500 block uppercase font-bold tracking-wider">Brasília</span>
              <span className="text-xs font-bold text-[#0B2545] font-mono block mt-0.5">07h55</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-orange-200/50 flex items-center text-[11px] text-orange-800 font-bold">
            <span>Apresentação às 03h00</span>
          </div>
        </div>

        {/* Flight VOLTA */}
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 border border-indigo-150 rounded-2xl p-5 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[#005C8A] text-white text-[10px] font-black px-3 py-1 rounded-bl-xl tracking-widest">
            {EMBARQUE_INFO.voos.volta.titulo}
          </div>

          <div className="flex items-center gap-2.5 mb-3">
            <span className="text-xs font-bold text-[#005C8A] bg-indigo-100 px-2.5 py-0.5 rounded-full">
              {EMBARQUE_INFO.voos.volta.cia}
            </span>
            <span className="text-stone-400 text-xs">•</span>
            <span className="text-stone-600 text-xs font-bold">{EMBARQUE_INFO.voos.volta.data}</span>
          </div>

          <div className="flex items-center justify-between gap-4 mt-2">
            <div>
              <span className="text-2xl font-mono font-black text-[#0B2545] tracking-wider">BSB</span>
              <span className="text-[10px] text-stone-500 block uppercase font-bold tracking-wider">Brasília</span>
              <span className="text-xs font-bold text-[#0B2545] font-mono block mt-0.5">21h15</span>
            </div>

            <div className="flex-1 flex flex-col items-center px-4 relative">
              <div className="h-0.5 bg-indigo-200 w-full absolute top-1/2 left-0 transform -translate-y-1/2 border-dashed" />
              <PlaneTakeoff className="w-5 h-5 text-[#005C8A] bg-indigo-50 z-10 px-0.5" />
            </div>

            <div className="text-right">
              <span className="text-2xl font-mono font-black text-[#0B2545] tracking-wider">GIG</span>
              <span className="text-[10px] text-stone-500 block uppercase font-bold tracking-wider">Rio / Galeão</span>
              <span className="text-xs font-bold text-[#0B2545] font-mono block mt-0.5">22h55</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-indigo-200/50 flex items-center text-[11px] text-[#005C8A] font-bold">
            <span>Direto das Atividades</span>
          </div>
        </div>

      </div>

      {/* Cartões de Embarque / QR Codes Upload Card */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-teal-50 text-[#00A3A6] rounded-xl">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-[#0B2545] text-base">Cartões de Embarque / QR Codes</h3>
            <p className="text-xs text-stone-500">
              Adicione as imagens dos seus QR Codes de ida e de volta para acesso rápido offline.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          {/* IDA */}
          <div className="border-2 border-dashed border-stone-200 rounded-2xl p-5 bg-[#FCFBF9] flex flex-col items-center justify-center text-center relative min-h-[220px]">
            <div className="w-full flex items-center justify-between mb-3">
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-orange-100 text-orange-800 border border-orange-200">
                IDA
              </span>
              <span className="text-xs font-bold text-stone-600">GIG → BSB (Rio/Galeão para Brasília)</span>
            </div>

            {qrCodeIda ? (
              <div className="relative w-full flex flex-col items-center space-y-3">
                <div 
                  onClick={() => setPreviewImage({ src: qrCodeIda, title: "Cartão de Embarque - Ida (GIG → BSB)" })}
                  className="relative group cursor-pointer rounded-xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-all bg-white p-1"
                  title="Clique para abrir em tela cheia"
                >
                  <img 
                    src={qrCodeIda} 
                    alt="QR Code Ida" 
                    className="max-h-60 object-contain rounded-lg transition-transform group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-white text-xs font-bold rounded-lg backdrop-blur-[1px]">
                    <ZoomIn className="w-4 h-4" />
                    <span>Toque para ampliar</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPreviewImage({ src: qrCodeIda, title: "Cartão de Embarque - Ida (GIG → BSB)" })}
                    className="px-3 py-1.5 rounded-xl bg-sky-50 text-[#005C8A] border border-sky-150 text-xs font-bold hover:bg-sky-100 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Abrir Imagem</span>
                  </button>
                  <button
                    onClick={() => removeQrCode('ida')}
                    className="px-3 py-1.5 rounded-xl bg-red-50 text-red-600 border border-red-150 text-xs font-bold hover:bg-red-100 transition-all cursor-pointer"
                  >
                    Remover / Trocar
                  </button>
                </div>
              </div>
            ) : (
              <label className="w-full flex flex-col items-center justify-center cursor-pointer py-6 group">
                <Upload className="w-8 h-8 text-stone-400 group-hover:text-[#00A3A6] transition-colors mb-2.5" />
                <span className="text-xs font-bold text-stone-700 mb-3">Faça o upload do QR Code de ida ou</span>
                <span className="px-4 py-2.5 bg-[#00A3A6] hover:bg-[#008285] text-white text-xs font-extrabold rounded-xl shadow-sm transition-all uppercase tracking-wider">
                  SELECIONAR IMAGEM
                </span>
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mt-3">
                  LIMITE: 1080 X 1080 PX (PNG, JPG)
                </span>
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={(e) => handleImageUpload(e, 'ida')}
                />
              </label>
            )}
          </div>

          {/* VOLTA */}
          <div className="border-2 border-dashed border-stone-200 rounded-2xl p-5 bg-[#FCFBF9] flex flex-col items-center justify-center text-center relative min-h-[220px]">
            <div className="w-full flex items-center justify-between mb-3">
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-indigo-100 text-[#005C8A] border border-indigo-200">
                VOLTA
              </span>
              <span className="text-xs font-bold text-stone-600">BSB → GIG (Brasília para Rio/Galeão)</span>
            </div>

            {qrCodeVolta ? (
              <div className="relative w-full flex flex-col items-center space-y-3">
                <div 
                  onClick={() => setPreviewImage({ src: qrCodeVolta, title: "Cartão de Embarque - Volta (BSB → GIG)" })}
                  className="relative group cursor-pointer rounded-xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-all bg-white p-1"
                  title="Clique para abrir em tela cheia"
                >
                  <img 
                    src={qrCodeVolta} 
                    alt="QR Code Volta" 
                    className="max-h-60 object-contain rounded-lg transition-transform group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-white text-xs font-bold rounded-lg backdrop-blur-[1px]">
                    <ZoomIn className="w-4 h-4" />
                    <span>Toque para ampliar</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPreviewImage({ src: qrCodeVolta, title: "Cartão de Embarque - Volta (BSB → GIG)" })}
                    className="px-3 py-1.5 rounded-xl bg-sky-50 text-[#005C8A] border border-sky-150 text-xs font-bold hover:bg-sky-100 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Abrir Imagem</span>
                  </button>
                  <button
                    onClick={() => removeQrCode('volta')}
                    className="px-3 py-1.5 rounded-xl bg-red-50 text-red-600 border border-red-150 text-xs font-bold hover:bg-red-100 transition-all cursor-pointer"
                  >
                    Remover / Trocar
                  </button>
                </div>
              </div>
            ) : (
              <label className="w-full flex flex-col items-center justify-center cursor-pointer py-6 group">
                <Upload className="w-8 h-8 text-stone-400 group-hover:text-[#00A3A6] transition-colors mb-2.5" />
                <span className="text-xs font-bold text-stone-700 mb-3">Faça o upload do QR Code de volta ou</span>
                <span className="px-4 py-2.5 bg-[#00A3A6] hover:bg-[#008285] text-white text-xs font-extrabold rounded-xl shadow-sm transition-all uppercase tracking-wider">
                  SELECIONAR IMAGEM
                </span>
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mt-3">
                  LIMITE: 1080 X 1080 PX (PNG, JPG)
                </span>
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={(e) => handleImageUpload(e, 'volta')}
                />
              </label>
            )}
          </div>
        </div>
      </div>

      {/* Ponto de Encontro Card */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 shadow-sm flex items-start gap-4">
        <div className="p-3 bg-sky-50 text-[#005C8A] rounded-xl shrink-0">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-extrabold text-[#0B2545] text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#005C8A]" />
            Ponto de encontro no aeroporto (ida)
          </h4>
          <p className="text-stone-700 text-xs font-bold leading-relaxed">
            Balcão da GOL (cia aérea), você vai encontrar o Paulo da Universo Lúdico que irá recepcionar o grupo.
          </p>
        </div>
      </div>

      {/* Interactive check-in helper checklists */}
      <div className="bg-white border border-stone-150 rounded-2xl p-5 md:p-6 shadow-sm">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-bold text-stone-850 text-base">Checklist e Roteiro de Viagem</h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Etapas fundamentais para sua viagem transcorrer sem imprevistos.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#FCFBF9] border border-stone-150 rounded-xl px-3 py-1.5 shrink-0 text-right">
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Concluído</span>
              <span className="text-sm font-extrabold text-[#00A3A6] font-mono">
                {checkedCount} de {totalItemsCount} ({percentage}%)
              </span>
            </div>

            <button
              onClick={resetProgress}
              title="Resetar"
              className="p-2.5 rounded-xl border border-stone-200 text-stone-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-stone-100 rounded-full h-1.5 mb-6">
          <div 
            className="bg-[#00A3A6] h-full rounded-full transition-all duration-350 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Section Checklist Map */}
        <div className="space-y-6">
          {sections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-3">
              <div className="flex items-center gap-2 pb-1.5 border-b border-stone-100">
                <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                <h4 className="font-bold text-stone-850 text-sm">{section.title}</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {(() => {
                  const filtered = section.list.filter(item => matchSearch(item, searchQuery));
                  if (filtered.length === 0) return <p className="text-stone-400 text-xs italic py-2 col-span-full">Nenhum item correspondente</p>;
                  return filtered.map((item, idx) => {
                    const originalIdx = section.list.indexOf(item);
                    const key = `${section.prefix}${originalIdx}`;
                    const isChecked = !!checkedItems[key];
                    return (
                      <button
                        key={idx}
                        onClick={() => toggleItem(key)}
                        className={`flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${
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
                        <span className={`text-xs leading-snug ${isChecked ? "line-through opacity-75" : "font-medium"}`}>
                          {highlightText(item, searchQuery)}
                        </span>
                      </button>
                    );
                  });
                })()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dispersal Warning */}
      <div className="bg-red-50 border border-red-150 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex gap-3.5 items-start">
          <ShieldAlert className="w-5.5 h-5.5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-red-800 text-xs uppercase tracking-wider mb-1">Aviso Crítico de Dispersão</h4>
            <p className="text-red-700 text-xs md:text-sm font-semibold leading-relaxed">
              {EMBARQUE_INFO.atencaoGrupo}
            </p>
          </div>
        </div>
      </div>

      {/* Full-screen Image Preview Modal */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setPreviewImage(null)}
        >
          {/* Header Bar */}
          <div 
            className="w-full max-w-lg flex items-center justify-between text-white mb-3 px-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2">
              <QrCode className="w-5 h-5 text-[#00A3A6]" />
              <span className="text-sm font-bold truncate">{previewImage.title}</span>
            </div>
            <button
              onClick={() => setPreviewImage(null)}
              className="p-2 rounded-full bg-white/15 hover:bg-white/30 text-white transition-all cursor-pointer"
              title="Fechar (ESC)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Container */}
          <div 
            className="relative max-w-lg w-full bg-white p-3 rounded-2xl shadow-2xl flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={previewImage.src} 
              alt={previewImage.title} 
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />
            <p className="text-[11px] text-stone-500 font-medium mt-3 text-center">
              Toque fora ou no botão fechar para voltar ao guia
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
