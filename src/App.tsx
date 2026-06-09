import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Map, 
  FileText, 
  Construction, 
  AlertTriangle, 
  ShieldCheck, 
  ArrowRight,
  UserX,
  DollarSign,
  Star
 } from 'lucide-react';
import heroImage from './assets/images/regenerated_image_1780455494432.webp';

export default function App() {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes for urgency

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const todayDate = new Date().toLocaleDateString('pt-BR');

  return (
    <div className="min-h-screen bg-[#080c1c] font-sans text-white overflow-x-hidden selection:bg-yellow-200 selection:text-slate-900">
      {/* Top Promo Ribbon */}
      <div className="bg-red-600 text-white py-2.5 px-4 text-center text-xs md:text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 border-b border-red-500 shadow-[0_2px_15px_rgba(220,38,38,0.3)]">
        <span className="inline-block w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
        <span>OFERTA VÁLIDA SOMENTE HOJE: {todayDate}</span>
      </div>

      {/* Hero Section */}
      <header className="pt-8 pb-12 md:pt-12 md:pb-20 px-4 max-w-4xl mx-auto">
        <div className="flex flex-col items-center text-center animate-fade-in-up">
          {/* Main Headline */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight mb-6 text-white tracking-tighter max-w-3xl animate-fade-in-up">
            +40 Projetos Prontos para Lucrar com <span className="text-yellow-500">KITNETS</span>
          </h1>

          {/* New Hero Image below the Headline */}
          <div className="w-full max-w-3xl my-8 animate-fade-in-up">
            <img
              src={heroImage}
              alt="Kitnet de Sucesso"
              width={800}
              height={533}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[450px] object-contain rounded-xl shadow-2xl mx-auto"
            />
          </div>

          {/* Subheading / Description */}
          <p className="text-lg md:text-xl text-slate-400 font-medium mb-8 max-w-2xl leading-relaxed">
            Receba 40+ projetos prontos, plantas detalhadas e o passo a passo para construir <span className="text-white underline decoration-yellow-500 decoration-2 underline-offset-4 font-bold">kitnets de alta demanda</span> mesmo começando do zero.
          </p>

          {/* Elegant Call to Action Area */}
          <div className="w-full max-w-md flex flex-col items-center">
            <a 
              href="https://pay.cakto.com.br/fcm6vmd_875633" 
              className="group bg-yellow-500 hover:bg-yellow-400 text-slate-950 px-8 py-4 rounded-lg text-lg font-black shadow-2xl transition-all transform hover:scale-[1.03] flex items-center gap-2 justify-center w-full uppercase tracking-wider"
              id="cta-hero"
            >
              GARANTIR AGORA
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Landmark Wrap for Semantic Accessibility and SEO */}
      <main id="main-content">
        {/* Pattern Interrupt / Connection */}
        <section className="bg-[#080c1c] py-16 px-4 border-y border-slate-900/60 content-visibility-auto">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="w-full md:w-1/2">
                <div className="bg-[#0b1227] p-8 rounded-2xl border-2 border-dashed border-slate-800/40">
                  <UserX className="w-16 h-16 text-yellow-500 mb-6" />
                  <h2 className="text-2xl md:text-3xl font-black mb-4 tracking-tighter uppercase italic text-white leading-tight">Você não precisa ser um engenheiro</h2>
                  <p className="text-slate-400 leading-tight font-medium">
                    Muitos acham que é preciso ter muito dinheiro ou experiência para lucrar com imóveis. <strong className="text-white uppercase italic">Mentira.</strong>
                    <br /><br />
                    O segredo está no <span className="text-yellow-500 font-black uppercase italic tracking-widest">projeto certo</span> and na execução inteligente. Kitnets são uma das formas mais rápidas e baratas de começar no mercado imobiliário.
                  </p>
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <div className="flex gap-4 items-center bg-[#0b1227] p-4 border-l-4 border-yellow-500 shadow-xl">
                  <CheckCircle2 className="text-yellow-500" />
                  <div>
                    <h3 className="font-bold text-lg uppercase italic tracking-tighter">Sem Erros de Obra</h3>
                    <p className="text-slate-400 text-sm">Pare de perder dinheiro e tempo precioso.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-center bg-[#0b1227] p-4 border-l-4 border-yellow-500 shadow-xl">
                  <CheckCircle2 className="text-yellow-500" />
                  <div>
                    <h3 className="font-bold text-lg uppercase italic tracking-tighter">Renda Vitalícia</h3>
                    <p className="text-slate-400 text-sm">Kitnets alugam 3x mais rápido que o normal.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-center bg-[#0b1227] p-4 border-l-4 border-yellow-500 shadow-xl">
                  <CheckCircle2 className="text-yellow-500" />
                  <div>
                    <h3 className="font-bold text-lg uppercase italic tracking-tighter">Escala Real</h3>
                    <p className="text-slate-400 text-sm">Crie seu império de imóveis do zero.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Product - KITNET PRO */}
        <section className="py-20 px-4 bg-[#080c1c] text-white content-visibility-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-yellow-500 leading-tight">O que vou receber?</h2>
          </div>

          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-[#0b1227] p-4 rounded-lg border border-slate-800/40 hover:border-yellow-500 transition-all group">
              <Map className="w-6 h-6 text-yellow-500 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-base font-bold mb-1 text-white">40+ Projetos Prontos</h3>
              <p className="text-slate-400 text-xs leading-tight">Projetos completos para você sair do papel imediatamente.</p>
            </div>
            <div className="bg-[#0b1227] p-4 rounded-lg border border-slate-800/40 hover:border-yellow-500 transition-all group">
              <FileText className="w-6 h-6 text-yellow-500 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-base font-bold mb-1 text-white">Plantas Organizadas</h3>
              <p className="text-slate-400 text-xs leading-tight">Plantas organizadas e fáceis de entender, mesmo para leigos.</p>
            </div>
            <div className="bg-[#0b1227] p-4 rounded-lg border border-slate-800/40 hover:border-yellow-500 transition-all group">
              <ShieldCheck className="w-6 h-6 text-yellow-500 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-base font-bold mb-1 text-white">+4 Bônus!</h3>
              <p className="text-slate-400 text-xs leading-tight">Bônus 1, 2, 3 e 4</p>
            </div>
            <div className="bg-[#0b1227] p-4 rounded-lg border border-slate-800/40 hover:border-yellow-500 transition-all group">
              <Construction className="w-6 h-6 text-yellow-500 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-base font-bold mb-1 text-white">Passo a Passo</h3>
              <p className="text-slate-400 text-xs leading-tight">Passo a passo da construção, do alicerce ao acabamento.</p>
            </div>
            <div className="bg-[#0b1227] p-4 rounded-lg border border-slate-800/40 hover:border-yellow-500 transition-all group">
              <AlertTriangle className="w-6 h-6 text-yellow-500 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="text-base font-bold mb-1 text-white">Zero Erros</h3>
              <p className="text-slate-400 text-xs leading-tight">Estratégias práticas para evitar erros na obra e economizar muito.</p>
            </div>
          </div>
        </section>

        {/* Seção de Bônus Exclusivos */}
        <section className="py-20 px-4 bg-[#080c1c] border-t border-slate-900/60 animate-fade-in content-visibility-auto">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-yellow-500 text-xs font-black tracking-widest uppercase bg-yellow-500/10 px-3 py-1 rounded-full">PRESENTES EXCLUSIVOS</span>
              <h2 className="text-3xl md:text-5xl font-black mt-4 mb-4 text-white leading-tight">
                Só hoje: Você ganha mais <span className="text-yellow-500">+4 Bônus!</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#0b1227] p-8 rounded-2xl border border-slate-800/40 flex gap-6 items-start shadow-2xl relative group hover:border-yellow-500 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 flex-shrink-0 border border-yellow-500/20">
                  <span className="text-2xl">🎁</span>
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-black tracking-wider uppercase text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded">Bônus 1</span>
                  <h3 className="text-xl font-bold mt-2 text-white uppercase italic tracking-tight">Checklist Mestre da Obra de Kitnet</h3>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                    O cronograma exato e checklist definitivo para gerenciar pedreiros, fiscalizar acabamentos e organizar as compras de materiais na obra de kitnets.
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-xs text-slate-500 line-through">De R$ 97,00</span>
                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">GRÁTIS HOJE</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#0b1227] p-8 rounded-2xl border border-slate-800/40 flex gap-6 items-start shadow-2xl relative group hover:border-yellow-500 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 flex-shrink-0 border border-yellow-500/20">
                  <span className="text-2xl">🎁</span>
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-black tracking-wider uppercase text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded">Bônus 2</span>
                  <h3 className="text-xl font-bold mt-2 text-white uppercase italic tracking-tight">20+ Projetos extras</h3>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                    Inspirações e variações extras de leiaute testadas para aproveitar qualquer medida de terreno ou sobrado com o maximum de economia.
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-xs text-slate-500 line-through">De R$ 147,00</span>
                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">GRÁTIS HOJE</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#0b1227] p-8 rounded-2xl border border-slate-800/40 flex gap-6 items-start shadow-2xl relative group hover:border-yellow-500 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 flex-shrink-0 border border-yellow-500/20">
                  <span className="text-2xl">🎁</span>
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-black tracking-wider uppercase text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded">Bônus 3</span>
                  <h3 className="text-xl font-bold mt-2 text-white uppercase italic tracking-tight">Lista de Materiais Econômicos</h3>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                    Tabela prática com marcas recomendadas de tubulações, pisos, revestimentos e tintas de excelente durabilidade com preço reduzido.
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-xs text-slate-500 line-through">De R$ 87,00</span>
                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">GRÁTIS HOJE</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#0b1227] p-8 rounded-2xl border border-slate-800/40 flex gap-6 items-start shadow-2xl relative group hover:border-yellow-500 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 flex-shrink-0 border border-yellow-500/20">
                  <span className="text-2xl">🎁</span>
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-black tracking-wider uppercase text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded">Bônus 4</span>
                  <h3 className="text-xl font-bold mt-2 text-white uppercase italic tracking-tight">Guia de Aprovação e Regularização</h3>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                    O caminho acelerado e simplificado para emitir certidões, aprovar sua construção na prefeitura local e legalizar seus aluguéis.
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-xs text-slate-500 line-through">De R$ 127,00</span>
                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">GRÁTIS HOJE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Offer / Pricing */}
        <section id="oferta" className="py-24 px-4 bg-[#080c1c] relative overflow-hidden content-visibility-auto">
          <div className="max-w-lg mx-auto bg-[#0d1730] rounded-2xl border-2 border-yellow-500 shadow-2xl relative z-10">
            <div className="bg-yellow-500 text-slate-950 text-center py-4">
              <h2 className="text-xl font-black tracking-widest uppercase italic">OFERTA ESPECIAL</h2>
            </div>
            
            <div className="p-8 md:p-12 text-center">
              <p className="text-slate-400 line-through text-lg font-bold mb-1 uppercase tracking-widest">De R$ 459,00</p>
              <p className="text-white text-sm uppercase font-bold mb-2">Por apenas</p>
              <div className="flex items-baseline justify-center mb-4">
                <span className="text-3xl font-bold text-white mr-2">R$</span>
                <span className="text-9xl font-black text-yellow-500 tracking-tighter italic leading-none">19</span>
                <span className="text-4xl font-bold text-white ml-1">,90</span>
              </div>
              <p className="text-yellow-500 font-bold mb-8 text-sm uppercase tracking-widest">Ou em até 12x no cartão de crédito</p>
              
              <ul className="text-left space-y-3 mb-10">
                <li className="flex items-start gap-2.5 font-medium text-slate-300">
                  <span className="text-lg leading-none select-none flex-shrink-0">🎁</span>
                  <span className="text-sm">Bônus 1 : Checklist Mestre da Obra de Kitnet</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium text-slate-300">
                  <span className="text-lg leading-none select-none flex-shrink-0">🎁</span>
                  <span className="text-sm">Bônus 2: 20+ Projetos extras</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium text-slate-300">
                  <span className="text-lg leading-none select-none flex-shrink-0">🎁</span>
                  <span className="text-sm">Bônus 3: Lista de Materiais Econômicos</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium text-slate-300">
                  <span className="text-lg leading-none select-none flex-shrink-0">🎁</span>
                  <span className="text-sm">Bônus 4: Guia de Aprovação e Regularização</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium text-slate-300">
                  <span className="text-lg leading-none select-none flex-shrink-0">✅</span>
                  <span className="text-sm">Acesso vitalício a 40+ Projetos</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium text-slate-300">
                  <span className="text-lg leading-none select-none flex-shrink-0">✅</span>
                  <span className="text-sm">Passo a passo</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium text-slate-300">
                  <span className="text-lg leading-none select-none flex-shrink-0">✅</span>
                  <span className="text-sm">Garantia 7 Dias</span>
                </li>
              </ul>

              <a 
                href="https://pay.cakto.com.br/fcm6vmd_875633"
                className="w-full bg-yellow-500 hover:bg-yellow-400 text-slate-950 py-3.5 rounded-lg text-lg font-black shadow-xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 uppercase italic tracking-wider"
                id="cta-final"
              >
                GARANTIR AGORA
              </a>
              
              {/* Security Badges below button */}
              <div className="mt-8 pt-6 border-t border-slate-800">
                <div className="flex justify-center gap-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-yellow-500" />
                    <span className="text-[10px] font-bold uppercase italic">Ambiente Seguro</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-yellow-500" />
                    <span className="text-[10px] font-bold uppercase italic">Acesso 100% Digital</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Icons Background */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.05] text-white">
               <DollarSign className="absolute top-10 left-10 w-24 h-24 rotate-12" />
               <Construction className="absolute bottom-20 right-10 w-32 h-32 -rotate-12" />
               <ShieldCheck className="absolute top-1/2 left-20 w-20 h-20 rotate-45" />
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="py-20 px-4 bg-[#080c1c] border-t border-slate-900/60 content-visibility-auto">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-yellow-500 text-xs font-black tracking-widest uppercase bg-yellow-500/10 px-3 py-1 rounded-full">QUEM JÁ ADQUIRIU</span>
              <h2 className="text-3xl md:text-5xl font-black mt-4 mb-4 text-white leading-tight">
                Histórias de Sucesso Reais
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto font-medium leading-tight">
                Veja os resultados de quem seguiu o passo a passo e transformou terrenos pequenos em fontes recorrentes de renda.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#0b1227] p-6 rounded-xl border border-slate-800/40 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-yellow-500 mb-4">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                  <p className="text-slate-300 font-medium text-sm leading-relaxed mb-6 italic">
                    "Comprei o KITNET PRO há 3 meses. As plantas são extremamente limpas e fáceis de passar para o mestre de obras. Já levantei 4 kitnets e todas já estão alugadas!"
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?fit=crop&w=80&h=80&q=80&fm=webp"
                    alt="Jorge Silva"
                    className="w-10 h-10 rounded-full object-cover border border-yellow-500/20"
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="font-bold text-white text-sm">Jorge Silva, 43 anos</h3>
                    <span className="text-slate-400 text-xs font-medium">Empreendedor / Rio de Janeiro - RJ</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#0b1227] p-6 rounded-xl border border-slate-800/40 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-yellow-500 mb-4">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                  <p className="text-slate-300 font-medium text-sm leading-relaxed mb-6 italic">
                    "Eu não entendia nada de obra. O guia de regularização e a lista de materiais econômicos me economizaram pelo menos R$ 15 mil. O retorno é garantido e rápido."
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=crop&w=80&h=80&q=80&fm=webp"
                    alt="Mariana Costa"
                    className="w-10 h-10 rounded-full object-cover border border-yellow-500/20"
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="font-bold text-white text-sm">Mariana Costa, 35 anos</h3>
                    <span className="text-slate-400 text-xs font-medium">Investidora / Campinas - SP</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#0b1227] p-6 rounded-xl border border-slate-800/40 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-yellow-500 mb-4">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                  <p className="text-slate-300 font-medium text-sm leading-relaxed mb-6 italic">
                    "Queria uma renda garantida para complementar a aposentadoria. O material é muito passo a passo e o suporte ajuda de verdade. Melhor investimento que fiz."
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?fit=crop&w=80&h=80&q=80&fm=webp"
                    alt="Carlos Eduardo"
                    className="w-10 h-10 rounded-full object-cover border border-yellow-500/20"
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="font-bold text-white text-sm">Carlos Eduardo, 51 anos</h3>
                    <span className="text-slate-400 text-xs font-medium">Aposentado / Curitiba - PR</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Simple */}
        <section className="py-20 px-4 bg-[#080c1c] content-visibility-auto">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-center mb-12 uppercase tracking-tighter italic text-yellow-500 leading-tight">Dúvidas Frequentes</h2>
            <div className="space-y-4">
              <div className="bg-[#0b1227] p-6 border-l-4 border-yellow-500">
                <h3 className="font-bold mb-2 uppercase text-white">Para quem é o KITNET PRO?</h3>
                <p className="text-slate-400 text-sm">Para iniciantes totais que querem gerar renda com imóveis de forma inteligente.</p>
              </div>
              <div className="bg-[#0b1227] p-6 border-l-4 border-yellow-500">
                <h3 className="font-bold mb-2 uppercase text-white">O acesso é vitalício?</h3>
                <p className="text-slate-400 text-sm">Sim. Uma vez adquirido, você poderá consultar o material para sempre, incluindo as atualizações.</p>
              </div>
              <div className="bg-[#0b1227] p-6 border-l-4 border-yellow-500">
                <h3 className="font-bold mb-2 uppercase text-white">Consigo adaptar as plantas?</h3>
                <p className="text-slate-400 text-sm">Com certeza. Nossos projetos são modulares e fáceis de adaptar para diferentes medidas de terreno.</p>
              </div>
              <div className="bg-[#0b1227] p-6 border-l-4 border-yellow-500">
                <h3 className="font-bold mb-2 uppercase text-white">É seguro comprar agora?</h3>
                <p className="text-slate-400 text-sm">Toda a transação é processada por uma plataforma de pagamentos criptografada e 100% segura.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Urgency Final */}
      <footer className="bg-[#080c1c] text-white py-16 px-4 text-center border-t border-slate-900/60 content-visibility-auto">
        <div className="max-w-2xl mx-auto">
          {/* Guarantee Block placed directly under the Last Purchase Button */}
          <div className="mt-12 bg-[#0b1227] p-6 md:p-8 rounded-2xl border border-slate-800/40 flex flex-col sm:flex-row items-center gap-6 text-left max-w-xl mx-auto shadow-2xl">
            <div className="w-20 h-20 flex-shrink-0 flex items-center justify-center">
               <div className="w-full h-full bg-[#060a16] rounded-full flex items-center justify-center border-4 border-emerald-500 p-2 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                  <ShieldCheck className="w-8 h-8 text-emerald-500" />
               </div>
            </div>
            <div>
              <h3 className="text-lg font-black mb-1 text-white uppercase tracking-tight">
                Garantia Incondicional de <span className="text-emerald-500">7 Dias</span>
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                O risco é todo nosso. Adquira o <strong className="text-white">KITNET PRO</strong> hoje, teste o material e veja os bônus. Se por qualquer motivo você não ficar satisfeito(a), basta enviar um e-mail e devolvemos <strong className="text-emerald-400">100% do seu investmento</strong>. Sem perguntas, sem letras miúdas.
              </p>
            </div>
          </div>

          <p className="mt-12 text-slate-400 text-[10px] uppercase tracking-widest font-black">
            © 2024 KITNET PRO - O Caminho Mais Curto Para a Liberdade Financeira
          </p>
          <div className="mt-8 pt-8 border-t border-slate-900 text-slate-400 text-[9px] leading-relaxed max-w-lg mx-auto uppercase">
            ESTE SITE NÃO É DO FACEBOOK: ESTE SITE NÃO FAZ PARTE DO SITE DO FACEBOOK OU DO FACEBOOK INC. ALÉM DISSO, ESTE SITE NÃO É ENDOSSADO PELO FACEBOOK EM QUALQUER ASPECTO. FACEBOOK É UMA MARCA REGISTRADA DO FACEBOOK, INC. OS RESULTADOS PODEM VARIAR DE PESSOA PARA PESSOA.
          </div>
        </div>
      </footer>
    </div>
  );
}
