"use client";

import React from "react";
import { 
  Home, 
  DollarSign, 
  Share2, 
  BarChart3, 
  History, 
  User, 
  Settings, 
  HelpCircle, 
  LogOut 
} from "lucide-react";

const menuItems = [
  { icon: Home, label: "Início", active: true },
  { icon: DollarSign, label: "Simular Empréstimo", active: false },
  { icon: Share2, label: "Open Finance", active: false },
  { icon: BarChart3, label: "Meu Score", active: false },
  { icon: History, label: "Histórico", active: false },
  { icon: User, label: "Perfil", active: false },
  { icon: Settings, label: "Configurações", active: false },
  { icon: HelpCircle, label: "Ajuda", active: false },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-[#110224] border-r border-purple-900/20 flex flex-col p-6 fixed left-0 top-0 z-50">
      {/* Logo NuFlow */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-9 h-9 bg-[#8234e9] rounded-xl flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(130,52,233,0.4)]">
          nu
        </div>
        <span className="text-xl font-bold tracking-tight text-white">NuFlow</span>
      </div>

      {/* Navegação */}
      <nav className="flex-1 flex flex-col gap-1">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${
              item.active 
                ? "bg-[#8234e9]/10 text-[#8234e9] border border-[#8234e9]/20" 
                : "text-gray-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <item.icon size={20} className={item.active ? "text-[#8234e9]" : "group-hover:text-white"} />
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Botão de Sair */}
      <div className="pt-6 border-t border-purple-900/20">
        <button className="flex items-center gap-3 p-3 w-full text-gray-500 hover:text-red-400 transition-colors">
          <LogOut size={20} />
          <span className="font-medium text-sm">Sair da conta</span>
        </button>
      </div>
    </aside>
  );
}