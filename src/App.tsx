import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  CheckCircle, 
  Clock, 
  Shield, 
  Rocket, 
  Zap, 
  Target, 
  Flame,
  AlertTriangle,
  Crown,
  Star,
  ArrowRight,
  Lock,
  Brain,
  TrendingUp,
  Award,
  Users,
  BookOpen,
  Heart,
  Lightbulb,
  Trophy,
  ChevronRight,
  X
} from 'lucide-react';

function App() {
  const [timeLeft, setTimeLeft] = useState(1247); // 20 minutos em segundos
  const [progress, setProgress] = useState(100);
  const [showUrgency, setShowUrgency] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
      
      setProgress((prev) => {
        if (prev <= 5) {
          setShowUrgency(true);
          return Math.max(0, prev - 0.1);
        }
        return prev - 0.12;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Top Confirmation Bar */}
      <div className="bg-gradient-to-r from-green-800 to-green-700 py-4 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-transparent"></div>
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-3 relative z-10">
          <div className="animate-pulse">
            <Mail className="w-6 h-6 text-green-300" />
          </div>
          <CheckCircle className="w-5 h-5 text-green-300" />
          <p className="text-white font-bold text-lg">
            🎉 <span className="text-green-300">PARABÉNS!</span> Você tomou uma decisão inteligente. Seu acesso já foi liberado e enviado para o seu e-mail.
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative bg-black py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,7,58,0.1)_0%,transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2220%22 height=%2220%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.02%22%3E%3Ccircle cx=%221%22 cy=%221%22 r=%221%22/%3E%3C/g%3E%3C/svg%3E')]"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <span className="inline-block bg-red-600/20 border border-red-500 px-6 py-3 rounded-full text-red-300 text-sm font-bold uppercase tracking-wider animate-pulse">
              ⚠ OPORTUNIDADE ÚNICA - APENAS PARA NOVOS ALUNOS
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
            <span className="bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent">
              Você acabou de investir na
            </span>
            <br />
            <span className="text-green-400">autonomia do seu filho...</span>
            <br />
            <span className="text-red-500">
              Mas está pronto para o próximo nível?
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-5xl mx-auto leading-relaxed font-medium mb-12">
            O que você comprou é apenas o <span className="text-yellow-400 font-bold">primeiro degrau</span> de uma escada que pode 
            <span className="text-green-400 font-bold"> transformar completamente</span> a relação que seu filho tem com responsabilidade, 
            disciplina e crescimento pessoal.
          </p>

          <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-6">A Verdade Que Poucos Pais Sabem:</h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <X className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-gray-300">
                    <span className="font-bold text-red-400">85% dos pais</span> param no básico e ficam presos no ciclo eterno de 
                    "manda → filho resiste → briga → faz por ele"
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-gray-300">
                    <span className="font-bold text-green-400">15% dos pais inteligentes</span> avançam para o nível que cria 
                    hábitos automáticos e filhos que agem por iniciativa própria
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Problem Awareness Section */}
      <div className="bg-white text-black py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              Por que a maioria dos pais <span className="text-red-600">falha</span><br />
              na educação de autonomia?
            </h2>
            
            <p className="text-xl text-gray-700 max-w-4xl mx-auto mb-12">
              Depois de 15 anos estudando desenvolvimento infantil e acompanhando milhares de famílias, 
              descobri que existe uma <span className="font-bold text-red-600">lacuna crítica</span> entre 
              ensinar tarefas básicas e criar verdadeira autonomia.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-8 h-8 text-red-500" />
                <h3 className="text-xl font-bold text-red-700">O Erro Fatal #1</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-bold">Focar apenas na tarefa</span> em vez de desenvolver o 
                sistema neurológico que cria o hábito automático. Resultado: dependência eterna dos pais.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="w-8 h-8 text-red-500" />
                <h3 className="text-xl font-bold text-red-700">O Erro Fatal #2</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-bold">Ignorar a psicologia motivacional</span> da criança. 
                Sem entender o que realmente move seu filho, você fica refém de brigas e negociações.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-8 h-8 text-red-500" />
                <h3 className="text-xl font-bold text-red-700">O Erro Fatal #3</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-bold">Não ter um sistema progressivo</span> que evolui com a criança. 
                O que funciona aos 5 anos precisa evoluir aos 8, 10, 12 anos.
              </p>
            </div>
          </div>

          <div className="bg-black text-white p-8 rounded-2xl">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-6">A Consequência Devastadora:</h3>
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="text-left">
                  <h4 className="text-xl font-bold text-red-400 mb-4">Aos 8-10 anos:</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li>• Criança ainda precisa ser lembrada de tudo</li>
                    <li>• Resistência crescente às tarefas</li>
                    <li>• Pais exaustos de repetir as mesmas coisas</li>
                    <li>• Conflitos diários por organização</li>
                  </ul>
                </div>
                <div className="text-left">
                  <h4 className="text-xl font-bold text-red-400 mb-4">Na adolescência:</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li>• Jovem sem disciplina interna</li>
                    <li>• Dificuldade extrema com responsabilidades</li>
                    <li>• Pais que fazem tudo pelo filho</li>
                    <li>• Preparação zero para a vida adulta</li>
                  </ul>
                </div>
              </div>
              <div className="mt-8 p-4 bg-red-900/30 border border-red-500 rounded-xl">
                <p className="text-xl font-bold">
                  <span className="text-red-400">A verdade dolorosa:</span> Sem o sistema correto, 
                  você está criando um adulto dependente que não conseguirá se virar sozinho.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Solution Section */}
      <div className="bg-gray-900 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
              A diferença entre <span className="text-green-400">autonomia básica</span><br />
              e <span className="text-yellow-400">autonomia total</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-2xl">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-blue-400">NÍVEL BÁSICO</h3>
                <p className="text-gray-400">(O que você já tem)</p>
              </div>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <span>Criança aprende tarefas específicas</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <span>Executa quando lembrada</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <span>Colabora com supervisão</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <span>Melhora a organização básica</span>
                </li>
              </ul>
              <div className="mt-6 p-4 bg-gray-700 rounded-xl">
                <p className="text-sm text-gray-400">
                  <span className="font-bold">Resultado:</span> Melhoria temporária que depende da sua presença constante.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-900/50 to-green-900/50 border-2 border-yellow-500 p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-green-400"></div>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-yellow-400">AUTONOMIA TOTAL</h3>
                <p className="text-green-400 font-bold">(O próximo nível)</p>
              </div>
              <ul className="space-y-4 text-white">
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                  <span><span className="font-bold">Sistema neurológico:</span> Hábitos automáticos sem lembretes</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                  <span><span className="font-bold">Motivação interna:</span> Age por orgulho pessoal, não por pressão</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                  <span><span className="font-bold">Evolução contínua:</span> Sistema que cresce com a criança</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                  <span><span className="font-bold">Mentalidade vencedora:</span> Disciplina que se aplica a tudo na vida</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                  <span><span className="font-bold">Independência total:</span> Você se torna observador, não supervisor</span>
                </li>
              </ul>
              <div className="mt-6 p-4 bg-green-900/50 border border-green-500 rounded-xl">
                <p className="text-sm text-green-300 font-bold">
                  Resultado: Transformação permanente que molda o caráter para a vida inteira.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Offer Section */}
      <div className="bg-black py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 via-transparent to-green-500/10"></div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500 px-6 py-3 rounded-full mb-6">
              <Crown className="w-6 h-6 text-yellow-400" />
              <span className="text-yellow-400 font-bold text-lg">UPGRADE EXCLUSIVO - APENAS PARA NOVOS ALUNOS</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              <span className="text-white">Desbloqueie o</span><br />
              <span className="bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">
                SISTEMA AUTONOMIA TOTAL
              </span><br />
              <span className="text-red-400">por apenas +R$37</span>
            </h2>
            
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              O método completo que transforma pequenas tarefas em <span className="text-green-400 font-bold">hábitos neurológicos permanentes</span>, 
              criando filhos que agem por <span className="text-yellow-400 font-bold">iniciativa própria</span> e desenvolvem 
              <span className="text-red-400 font-bold"> mentalidade de vencedor</span> desde cedo.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-red-500 rounded-2xl p-8 relative overflow-hidden shadow-2xl mb-12">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-green-400"></div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">🧠 MÓDULO 1: Neurociência da Autonomia</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <span>Como o cérebro infantil forma hábitos automáticos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <span>Os 3 gatilhos neurológicos que criam disciplina interna</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <span>Técnica do "Loop de Recompensa Interna"</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <span>Como eliminar a resistência cerebral às tarefas</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">🎯 MÓDULO 2: Psicologia Motivacional</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <span>Mapeamento do perfil motivacional do seu filho</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <span>Sistema de gamificação personalizada</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <span>Como transformar obrigação em desejo</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <span>Técnicas de auto-motivação duradoura</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">🚀 MÓDULO 3: Sistema Evolutivo</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <span>Progressão por idades: 4-6, 7-9, 10-12, 13+ anos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <span>Desafios crescentes que mantêm o interesse</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <span>Como transferir autonomia para estudos e vida social</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <span>Preparação para independência total na adolescência</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">👑 MÓDULO 4: Mentalidade Vencedora</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                    <span>Como instalar orgulho pessoal e autoestima sólida</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                    <span>Desenvolvimento de liderança e iniciativa</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                    <span>Resiliência e capacidade de superar obstáculos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                    <span>Mentalidade de crescimento contínuo</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-green-900/50 to-blue-900/50 border border-green-500 rounded-xl">
              <div className="text-center">
                <h4 className="text-2xl font-bold text-white mb-4">🎁 BÔNUS EXCLUSIVOS (Valor: R$297)</h4>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="bg-black/50 p-4 rounded-lg">
                    <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <p className="text-white font-bold">Sistema de Recompensas Inteligentes</p>
                    <p className="text-gray-400">Planilha completa com 50+ ideias de recompensas não-materiais</p>
                  </div>
                  <div className="bg-black/50 p-4 rounded-lg">
                    <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <p className="text-white font-bold">Grupo VIP de Pais</p>
                    <p className="text-gray-400">Acesso ao grupo exclusivo para troca de experiências</p>
                  </div>
                  <div className="bg-black/50 p-4 rounded-lg">
                    <Lightbulb className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="text-white font-bold">Consultoria Express</p>
                    <p className="text-gray-400">1 sessão de 30min para personalizar o método</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Value Comparison */}
          <div className="bg-white text-black p-8 rounded-2xl mb-12">
            <h3 className="text-3xl font-bold text-center mb-8">Valor Real vs. Investimento</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-bold text-red-600 mb-4">Se você fosse contratar:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Psicólogo infantil: R$150/sessão x 10 = <span className="font-bold">R$1.500</span></li>
                  <li>• Coach parental: R$200/sessão x 8 = <span className="font-bold">R$1.600</span></li>
                  <li>• Curso de neurociência infantil: <span className="font-bold">R$897</span></li>
                  <li>• Consultoria personalizada: <span className="font-bold">R$500</span></li>
                </ul>
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="font-bold text-red-700 text-xl">Total: R$4.497</p>
                </div>
              </div>
              <div>
                <h4 className="text-xl font-bold text-green-600 mb-4">Seu investimento hoje:</h4>
                <div className="text-center">
                  <div className="text-6xl font-black text-green-600 mb-2">R$37</div>
                  <p className="text-gray-600 mb-4">Acesso completo + bônus + suporte</p>
                  <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                    <p className="font-bold text-green-700">
                      Economia de <span className="text-2xl">R$4.460</span>
                    </p>
                    <p className="text-sm text-gray-600">Mais de 99% de desconto</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mb-8">
            <button className="w-full max-w-3xl bg-gradient-to-r from-green-500 to-green-400 text-black font-black text-xl md:text-3xl py-8 px-8 rounded-xl hover:from-green-400 hover:to-green-300 transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-green-500/50 mb-4">
              <div className="flex items-center justify-center gap-3">
                <Rocket className="w-8 h-8" />
                <span>SIM! QUERO O SISTEMA AUTONOMIA TOTAL AGORA</span>
                <ArrowRight className="w-8 h-8" />
              </div>
            </button>
            
            <div className="flex items-center justify-center gap-6 text-sm text-gray-400 mb-4">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>Pagamento 100% seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span>Acesso imediato</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>Garantia de 7 dias</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scarcity Section */}
      <div className="bg-red-900 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-black text-white mb-4">
              ⏰ ESTA OPORTUNIDADE É ÚNICA E IRREPETÍVEL
            </h3>
            <p className="text-xl text-red-200 mb-6">
              Esta oferta só aparece <span className="font-bold text-white">uma única vez</span> para novos alunos. 
              Se você fechar esta página, <span className="font-bold text-white">não verá novamente</span>.
            </p>
          </div>
          
          <div className="bg-black/50 rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-white font-bold text-lg">Tempo restante para esta oferta:</span>
              <div className="bg-red-600 px-6 py-3 rounded-lg font-mono text-3xl font-bold">
                {formatTime(timeLeft)}
              </div>
            </div>
            
            <div className="w-full bg-gray-800 rounded-full h-4 overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${
                  showUrgency ? 'bg-red-500 animate-pulse' : 'bg-gradient-to-r from-red-500 to-yellow-500'
                }`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            
            {showUrgency && (
              <div className="mt-4 text-center">
                <span className="bg-red-600 text-white px-6 py-3 rounded-full text-lg font-bold animate-pulse">
                  🚨 ÚLTIMOS MINUTOS - DECISÃO NECESSÁRIA AGORA!
                </span>
              </div>
            )}
          </div>

          <div className="bg-black/70 border border-red-500 rounded-xl p-6">
            <h4 className="text-xl font-bold text-white mb-4 text-center">Por que esta oferta não se repetirá?</h4>
            <div className="grid md:grid-cols-2 gap-6 text-red-200">
              <div>
                <p className="mb-3">
                  <span className="font-bold text-white">1. Valor real:</span> O conteúdo vale mais de R$4.000 
                  se fosse adquirido separadamente.
                </p>
                <p>
                  <span className="font-bold text-white">2. Exclusividade:</span> Apenas novos alunos têm 
                  acesso a este preço especial.
                </p>
              </div>
              <div>
                <p className="mb-3">
                  <span className="font-bold text-white">3. Suporte limitado:</span> Não posso oferecer 
                  consultoria personalizada para muitas pessoas.
                </p>
                <p>
                  <span className="font-bold text-white">4. Estratégia comercial:</span> Esta é minha forma 
                  de recompensar quem confia no meu trabalho.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof */}
      <div className="bg-gray-100 text-black py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12">O que pais inteligentes estão dizendo:</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">MC</span>
                </div>
                <div>
                  <p className="font-bold">Marina Costa</p>
                  <p className="text-sm text-gray-600">Mãe de 2 filhos</p>
                </div>
              </div>
              <p className="text-gray-700 italic mb-4">
                "Em 3 semanas meu filho de 8 anos começou a arrumar o quarto sozinho, 
                sem eu pedir. O sistema neurológico realmente funciona!"
              </p>
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">RS</span>
                </div>
                <div>
                  <p className="font-bold">Roberto Silva</p>
                  <p className="text-sm text-gray-600">Pai de 3 filhos</p>
                </div>
              </div>
              <p className="text-gray-700 italic mb-4">
                "Parei de ser o 'pai chato' que fica cobrando. Agora eles fazem tudo 
                por iniciativa própria. Mudança total na dinâmica familiar."
              </p>
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">AL</span>
                </div>
                <div>
                  <p className="font-bold">Ana Lucia</p>
                  <p className="text-sm text-gray-600">Mãe solo</p>
                </div>
              </div>
              <p className="text-gray-700 italic mb-4">
                "Como mãe solo, precisava que minha filha fosse independente. 
                O método evolutivo foi perfeito - ela cresceu junto com o sistema."
              </p>
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Guarantee Section */}
      <div className="bg-gray-100 text-black py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-2xl p-8 shadow-2xl border border-gray-200">
            <div className="mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h3 className="text-3xl font-black mb-6">GARANTIA BLINDADA DE 7 DIAS</h3>
            
            <div className="text-left max-w-3xl mx-auto space-y-6 text-lg">
              <p className="font-bold text-center text-2xl mb-6 text-green-600">
                Você tem zero risco. Eu assumo todo o risco por você.
              </p>
              
              <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
                <p className="font-bold text-green-700 mb-3">Se em até 7 dias você não perceber:</p>
                <ul className="space-y-2 text-green-700">
                  <li>• Seu filho agindo com mais iniciativa própria</li>
                  <li>• Redução significativa nas brigas por organização</li>
                  <li>• Mudança na atitude dele em relação às responsabilidades</li>
                  <li>• Sinais claros de que o sistema está funcionando</li>
                </ul>
              </div>
              
              <div className="text-center">
                <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
                  <p className="font-bold text-red-700 text-2xl mb-2">
                    EU DEVOLVO CADA CENTAVO
                  </p>
                  <p className="text-red-600">
                    Sem perguntas, sem burocracia, sem complicação.
                  </p>
                </div>
              </div>
              
              <p className="text-center text-gray-600 font-medium">
                Você não perde nada testando. Mas seu filho pode perder anos de desenvolvimento 
                se você não agir agora.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final Decision Section */}
      <div className="bg-black py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
            A decisão mais importante<br />
            <span className="text-green-400">para o futuro do seu filho</span><br />
            <span className="text-red-400">está nas suas mãos</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-4xl mx-auto">
            <div className="bg-red-900/30 border border-red-500 p-6 rounded-xl">
              <h4 className="text-xl font-bold text-red-400 mb-4">❌ Se você não agir agora:</h4>
              <ul className="text-left space-y-2 text-gray-300">
                <li>• Continuará no ciclo eterno de cobranças</li>
                <li>• Seu filho crescerá dependente da sua supervisão</li>
                <li>• Perderá esta oportunidade única para sempre</li>
                <li>• Pagará muito mais caro por resultados menores</li>
                <li>• Se arrependerá quando for tarde demais</li>
              </ul>
            </div>
            
            <div className="bg-green-900/30 border border-green-500 p-6 rounded-xl">
              <h4 className="text-xl font-bold text-green-400 mb-4">✅ Se você agir agora:</h4>
              <ul className="text-left space-y-2 text-gray-300">
                <li>• Terá um filho independente e orgulhoso</li>
                <li>• Eliminará brigas e cobranças diárias</li>
                <li>• Construirá hábitos que durarão para sempre</li>
                <li>• Investirá no futuro com garantia total</li>
                <li>• Se tornará exemplo para outros pais</li>
              </ul>
            </div>
          </div>
          
          <div className="mb-8">
            <button className="w-full max-w-3xl bg-gradient-to-r from-green-500 to-green-400 text-black font-black text-xl md:text-3xl py-8 px-8 rounded-xl hover:from-green-400 hover:to-green-300 transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-green-500/50 mb-6">
              <div className="flex items-center justify-center gap-3">
                <Heart className="w-8 h-8" />
                <span>SIM! QUERO TRANSFORMAR A VIDA DO MEU FILHO</span>
                <Heart className="w-8 h-8" />
              </div>
            </button>
            
            <p className="text-green-400 font-bold text-lg mb-8">
              👆 Clique agora e garante o futuro do seu filho por apenas R$37
            </p>
          </div>
          
          <div className="text-center">
            <button className="text-gray-500 text-sm hover:text-gray-400 transition-colors">
              Não, obrigado. Prefiro continuar no método básico e aceito que meu filho pode levar anos para desenvolver autonomia real.
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500 text-sm">
            © 2024 - Sistema Autonomia Total | Todos os direitos reservados | Pagamento seguro | Suporte especializado
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;