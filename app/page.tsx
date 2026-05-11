"use client";

import React, { useState, useEffect, useMemo } from "react";
import { 
  Lock, User, ShieldCheck, Activity, Clock, CheckCircle2, 
  ListChecks, AlertTriangle, Smartphone, LogOut, ShieldAlert, Key, Globe,
  TrendingUp, Share2, Plus, Zap, RefreshCw, ChevronRight, X
} from "lucide-react";

import { Queue } from "@/lib/structures/Queue";
import { LinkedList } from "@/lib/structures/LinkedList";
import { HashTable } from "@/lib/structures/HashTable";
import { BinarySearchTree } from "@/lib/structures/BinarySearchTree";

// --- INTERFACES ---
interface Usuario { 
  cpf: string; senhaHash: string; nome: string; score: number; renda: number;
  dadosImportados: string[]; sessao: any;
}
interface PedidoEmprestimo { id: number; valor: number; status: string; data: string; }

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cpfInput, setCpfInput] = useState("");
  const [senhaInput, setSenhaInput] = useState("");
  const [valorDesejado, setValorDesejado] = useState(5000);
  const [isSyncing, setIsSyncing] = useState(false);

  // Estruturas
  const usersTable = useMemo(() => new HashTable<string, Usuario>(), []);
  const rankingTree = useMemo(() => new BinarySearchTree<Usuario>(), []);
  const [filaAnalise] = useState(new Queue<PedidoEmprestimo>());
  const [historicoFinal] = useState(new LinkedList<PedidoEmprestimo>());

  const [usuarioAtual, setUsuarioAtual] = useState<Usuario | null>(null);
  const [pedidosFila, setPedidosFila] = useState<PedidoEmprestimo[]>([]);
  const [pedidosHistorico, setPedidosHistorico] = useState<PedidoEmprestimo[]>([]);

  // --- LÓGICA DINÂMICA DE CRÉDITO ---
  const jurosBase = 2.9;
  const descontoOpenFinance = (usuarioAtual?.dadosImportados.length || 0) * 0.4;
  const taxaFinal = Math.max(1.5, jurosBase - (usuarioAtual?.score ? usuarioAtual.score / 400 : 0) - descontoOpenFinance);
  const limiteMaximo = (usuarioAtual?.score || 0) * 35;
  const chanceAprovacao = (valorDesejado <= limiteMaximo) ? "Alta" : "Baixa";

  // --- BLOCO DOS PERFIS (CORRIGIDO) ---
  useEffect(() => {
    const dadosIniciais: Usuario[] = [
      { 
        cpf: "111.111.111-11", 
        senhaHash: "sha256_hash_salt_11111111_protected", 
        nome: "Federico Valverde Verde", 
        score: 680, 
        renda: 4500, 
        dadosImportados: [],
        sessao: { ultimoAcesso: "Agora", dispositivo: "Windows 11", ip: "192.168.1.21", local: "Recife, PE" }
      },
      { 
        cpf: "222.222.222-22", 
        senhaHash: "sha256_hash_salt_22222222_protected", 
        nome: "Maria do Carmo Silva", 
        score: 890, 
        renda: 8500, 
        dadosImportados: ["Inter", "C6 Bank"],
        sessao: { ultimoAcesso: "Hoje, 10:45", dispositivo: "iPhone 15 Pro", ip: "172.20.10.1", local: "Recife, PE" }
      }
    ];

    dadosIniciais.forEach(u => {
      usersTable.put(u.cpf, u);
      rankingTree.insert(u.score, u);
    });
  }, [usersTable, rankingTree]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = usersTable.get(cpfInput);
    if (user && user.senhaHash === `sha256_hash_salt_${senhaInput}_protected`) {
      setUsuarioAtual(user);
      setIsLoggedIn(true);
    } else alert("Credenciais inválidas.");
  };

  // --- LÓGICA DE TOGGLE DO OPEN FINANCE (CORRIGIDA) ---
  const handleSyncOpenFinance = (bank: string) => {
    if (!usuarioAtual) return;

    const jaConectado = usuarioAtual.dadosImportados.includes(bank);

    if (jaConectado) {
      // Se já está conectado, vamos REMOVER
      const novosDados = usuarioAtual.dadosImportados.filter(b => b !== bank);
      const novoScore = Math.max(0, usuarioAtual.score - 85); 
      setUsuarioAtual({ ...usuarioAtual, score: novoScore, dadosImportados: novosDados });
    } else {
      // Se não está conectado, vamos ADICIONAR com delay de sync
      setIsSyncing(true);
      setTimeout(() => {
        const novoScore = Math.min(usuarioAtual.score + 85, 1000);
        setUsuarioAtual({ 
          ...usuarioAtual, 
          score: novoScore, 
          dadosImportados: [...usuarioAtual.dadosImportados, bank] 
        });
        setIsSyncing(false);
      }, 800);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#06010f] p-6 text-white">
        <div className="w-full max-w-md bg-[#110224] p-10 rounded-[2.5rem] border border-purple-900/30 text-center shadow-2xl">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 mx-auto font-black text-2xl shadow-lg shadow-primary/20 text-white">nu</div>
          <h2 className="text-2xl font-bold mb-8">NuFlow Secure</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="text" placeholder="CPF (111.111.111-11)" value={cpfInput} onChange={(e) => setCpfInput(e.target.value)} className="w-full bg-black/40 border border-purple-900/20 p-4 rounded-2xl text-white outline-none focus:border-primary transition-all" />
            <input type="password" placeholder="Senha" value={senhaInput} onChange={(e) => setSenhaInput(e.target.value)} className="w-full bg-black/40 border border-purple-900/20 p-4 rounded-2xl text-white outline-none focus:border-primary transition-all" />
            <button className="w-full py-4 bg-primary text-white rounded-2xl font-bold hover:brightness-110 shadow-lg shadow-primary/20 transition-all">Acessar Conta</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto min-h-screen bg-[#06010f] text-white">
      <header className="flex justify-between items-center bg-[#110224] p-6 rounded-[2rem] border border-purple-900/20 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center font-bold text-white shadow-lg">{usuarioAtual?.nome.charAt(0)}</div>
          <div>
            <h1 className="text-lg font-bold">{usuarioAtual?.nome}</h1>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest flex items-center gap-1 text-white">
              <ShieldCheck size={10} className="text-emerald-500"/> Ambiente Seguro
            </p>
          </div>
        </div>
        <button onClick={() => setIsLoggedIn(false)} className="bg-white/5 text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:text-red-500 transition-all flex items-center gap-2">
          <LogOut size={16}/> Sair
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#110224] p-8 rounded-[2.5rem] border border-purple-900/20 flex flex-col items-center relative overflow-hidden">
            <h3 className="text-[10px] font-black text-gray-500 uppercase mb-8 tracking-widest">Score de Crédito</h3>
            <div className="relative w-48 h-24 overflow-hidden">
               <div className="absolute w-48 h-48 border-[12px] border-black/40 rounded-full"></div>
               <div 
                 className="absolute w-48 h-48 border-[12px] border-primary rounded-full border-b-transparent border-l-transparent transition-all duration-1000 ease-out"
                 style={{ transform: `rotate(${45 + ((usuarioAtual?.score || 0) / 1000) * 180}deg)` }}
               ></div>
               <div className="absolute bottom-0 left-0 w-full text-center">
                  <span className="text-4xl font-black text-white">{usuarioAtual?.score}</span>
               </div>
            </div>
            <div className="flex justify-between w-full px-4 mt-4 text-[9px] font-bold text-gray-600 uppercase">
              <span>0</span><span>500</span><span>1000</span>
            </div>
            <div className="mt-8 w-full p-4 bg-primary/5 border border-primary/10 rounded-2xl">
               <div className="flex items-center gap-2 text-primary font-bold text-xs mb-1">
                  <Zap size={14}/> Insight NuFlow
               </div>
               <p className="text-[10px] text-gray-400 leading-relaxed italic">
                 {usuarioAtual?.score && usuarioAtual.score > 700 
                  ? "Seu perfil é classificado como excelente. Você tem acesso às melhores taxas do mercado." 
                  : "Conecte ou desconecte bancos para ajustar seu score em tempo real."}
               </p>
            </div>
          </div>

          <div className="bg-[#110224] p-6 rounded-[2.5rem] border border-purple-900/20">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2"><Share2 size={14} className="text-primary"/> Open Finance</h3>
              {isSyncing && <RefreshCw size={12} className="animate-spin text-primary"/>}
            </div>
            <div className="space-y-3">
              {["PicPay", "Banco do Brasil"].map(bank => (
                <button key={bank} onClick={() => handleSyncOpenFinance(bank)} disabled={isSyncing}
                  className={`w-full p-4 rounded-2xl text-[10px] font-bold flex justify-between items-center transition-all ${
                    usuarioAtual?.dadosImportados.includes(bank) 
                    ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" 
                    : "bg-white/5 text-gray-400 border border-white/5 hover:border-primary/50"
                  }`}>
                  <div className="flex items-center gap-3 text-white">
                    <div className={`w-2 h-2 rounded-full ${usuarioAtual?.dadosImportados.includes(bank) ? "bg-emerald-500" : "bg-gray-700"}`}></div>
                    {bank}
                  </div>
                  {usuarioAtual?.dadosImportados.includes(bank) ? <X size={14} className="text-emerald-500 opacity-60"/> : <Plus size={14}/>}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-8">
           <div className="bg-[#110224] p-8 rounded-[3rem] border border-primary/10 shadow-2xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                 <div>
                    <h2 className="text-2xl font-bold">Simulador de Crédito</h2>
                    <p className="text-xs text-gray-500 mt-1 uppercase tracking-tighter text-white">Análise em tempo real baseada em Score e Dados Externos</p>
                 </div>
                 <div className="flex gap-2">
                    <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-500 text-[10px] font-bold uppercase">
                      TAXA: {taxaFinal.toFixed(1)}% a.m.
                    </div>
                    <div className={`px-4 py-2 rounded-xl text-[10px] font-bold border uppercase ${chanceAprovacao === "Alta" ? "bg-primary/10 border-primary/20 text-primary" : "bg-red-500/10 border-red-500/20 text-red-500"}`}>
                      CHANCE: {chanceAprovacao}
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                 <div className="space-y-10">
                    <div className="space-y-4">
                       <div className="flex justify-between items-end">
                          <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest text-white">Valor Solicitado</span>
                          <span className="text-4xl font-black text-white">R$ {valorDesejado.toLocaleString()}</span>
                       </div>
                       <input 
                         type="range" min="1000" max="50000" step="1000" 
                         value={valorDesejado} 
                         onChange={(e) => setValorDesejado(Number(e.target.value))} 
                         className="w-full accent-primary h-1 bg-white/10 rounded-full appearance-none cursor-pointer" 
                       />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-5 bg-black/40 rounded-[2rem] border border-white/5">
                          <p className="text-[9px] text-gray-500 font-bold uppercase mb-1">Seu Limite</p>
                          <p className="text-xl font-bold text-white">R$ {limiteMaximo.toLocaleString()}</p>
                       </div>
                       <div className="p-5 bg-black/40 rounded-[2rem] border border-white/5">
                          <p className="text-[9px] text-gray-500 font-bold uppercase mb-1">Parcela (24x)</p>
                          <p className="text-xl font-bold text-primary">R$ {((valorDesejado * (1 + taxaFinal/100)) / 24).toLocaleString(undefined, {maximumFractionDigits: 2})}</p>
                       </div>
                    </div>
                 </div>
                 <div className="bg-black/20 p-8 rounded-[2.5rem] border border-white/5 flex flex-col justify-between">
                    <div className="space-y-4">
                       <h4 className="text-xs font-bold uppercase text-gray-500 tracking-widest text-white">Resumo da Oferta</h4>
                       <div className="space-y-2 text-white">
                          <div className="flex justify-between text-xs"><span>Juros totais</span><span className="text-red-400 font-bold">+ R$ {(valorDesejado * (taxaFinal/100) * 24).toLocaleString()}</span></div>
                          <div className="flex justify-between text-xs"><span>Benefício Open Finance</span><span className="text-emerald-400 font-bold">- R$ {(descontoOpenFinance * 100).toFixed(0)} pts base</span></div>
                       </div>
                    </div>
                    <button onClick={() => {
                      const novo: PedidoEmprestimo = { id: Date.now(), valor: valorDesejado, status: "Pendente", data: new Date().toLocaleTimeString() };
                      filaAnalise.enqueue(novo);
                      setPedidosFila(filaAnalise.toArray());
                    }} className="w-full py-5 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 mt-8">
                      Contratar Empréstimo <ChevronRight size={20}/>
                    </button>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#110224] p-6 rounded-[2.5rem] border border-purple-900/20 text-white">
                 <h3 className="text-[10px] font-black text-amber-500 uppercase mb-6 tracking-widest flex items-center gap-2 text-white"><Clock size={14}/> Esteira de Análise (Queue)</h3>
                 <div className="space-y-3">
                   {pedidosFila.map(p => (
                     <div key={p.id} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex justify-between items-center text-white">
                        <span className="text-xs font-bold">R$ {p.valor.toLocaleString()}</span>
                        <div className="flex items-center gap-2">
                           <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></span>
                           <span className="text-[9px] font-bold text-amber-500 uppercase">Em Análise</span>
                        </div>
                     </div>
                   ))}
                 </div>
              </div>
              <div className="bg-[#110224] p-6 rounded-[2.5rem] border border-purple-900/20 text-white">
                 <h3 className="text-[10px] font-black text-emerald-500 uppercase mb-6 tracking-widest flex items-center gap-2"><ListChecks size={14}/> Últimas Decisões</h3>
                 <div className="space-y-3">
                    {pedidosHistorico.map(p => (
                      <div key={p.id} className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 flex justify-between items-center text-white">
                         <span className="text-xs font-bold text-white">R$ {p.valor.toLocaleString()}</span>
                         <span className="text-[9px] font-black text-emerald-500 uppercase bg-emerald-500/10 px-2 py-1 rounded">Aprovado</span>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}