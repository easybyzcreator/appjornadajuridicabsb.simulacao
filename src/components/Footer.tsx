import { Sparkles, Compass, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-stone-100 py-6 mt-8 shadow-inner" id="main-footer">
      <div className="max-w-4xl mx-auto px-4">
        {/* Logos section matching bottom layout of PDF pages */}
        <div className="grid grid-cols-2 gap-6 items-center justify-center max-w-md mx-auto pt-2 pb-6 border-b border-stone-100">
          
          {/* Universo Lúdico (Realização) */}
          <div className="flex flex-col items-center text-center">
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-2">
              Realização
            </span>
            <div className="flex items-center gap-2">
              <img 
                src="https://i.ibb.co/9zhbRHY/universo-2.png" 
                alt="Universo Lúdico Logo" 
                referrerPolicy="no-referrer"
                className="h-10 object-contain shrink-0"
              />
              <div className="text-left leading-none">
                <div className="text-xs font-black tracking-tight text-[#00509E] uppercase leading-none">
                  UNIVERSO
                </div>
                <div className="text-sm font-black tracking-tight text-[#00509E] uppercase leading-none">
                  LÚDICO
                </div>
                <div className="text-[6px] font-bold text-stone-500 tracking-wider uppercase mt-0.5">
                  VIAGENS PEDAGÓGICAS
                </div>
              </div>
            </div>
          </div>

          {/* Pati Tour (Apoio) */}
          <div className="flex flex-col items-center text-center border-l border-stone-150 pl-6">
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mb-2">
              Apoio
            </span>
            <div className="flex items-center gap-2">
              <img 
                src="https://i.ibb.co/5W1jVmVt/logo-patitour-oficial.png" 
                alt="Pati Tour Logo" 
                referrerPolicy="no-referrer"
                className="h-10 object-contain"
              />
              <div className="text-left leading-none">
                <div className="text-xs font-extrabold tracking-tight text-[#333333] italic">
                  PATI TOUR
                </div>
                <div className="text-[7px] font-medium text-[#7A9A5F] tracking-tight uppercase mt-0.5">
                  Turismo Pedagógico
                </div>
                <div className="text-[5px] text-stone-500 leading-none">
                  &amp; Experiências
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footnote matching PDF decorative illustrations */}
        <div className="mt-6 text-center">
          <p className="text-[11px] text-stone-400 font-medium">
            © 2027 Universidade de Direito • Viagem Pedagógica Brasília. Todos os direitos reservados.
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-1.5 text-[10px] text-stone-500 font-semibold bg-[#FCFBF9] border border-stone-150 py-1 px-3 rounded-full w-fit mx-auto">
            <ShieldCheck className="w-3.5 h-3.5 text-[#00A3A6]" />
            Guia de bolso offline seguro para estudantes
          </div>
        </div>

        {/* Developed By Easy Byz Creator */}
        <div className="mt-8 pt-6 border-t border-stone-100 flex flex-col items-center text-center" id="developer-footer">
          <span className="text-[9px] text-[#8fa0b5] font-black uppercase tracking-widest mb-3">
            Desenvolvido Por
          </span>
          <a 
            href="https://www.easybyzcreator.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex flex-col items-center transition-all hover:scale-105"
            title="Acesse Easy Byz Creator"
          >
            <img 
              src="https://i.ibb.co/cK5GZZ7g/logo-easybyzcreator.png" 
              alt="Easy Byz Creator Logo" 
              referrerPolicy="no-referrer"
              className="h-24 object-contain"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
