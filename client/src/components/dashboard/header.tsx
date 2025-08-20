import { Menu, ChevronDown, User, Building2, Clock, Activity, Search } from "lucide-react";
import { NotificationCenter } from "./notification-center";

interface HeaderProps {
  onMenuClick: () => void;
  summary?: any;
  specialists?: any[];
}

export function Header({ onMenuClick, summary, specialists }: HeaderProps) {
  return (
    <header className="legal-header-gradient">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={onMenuClick}
              className="lg:hidden text-[var(--legal-navy)] hover:text-[var(--legal-gold)] p-2 rounded-lg hover:bg-[var(--legal-gold)]/10 transition-colors"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[var(--legal-navy)] to-[var(--legal-blue)] rounded-lg flex items-center justify-center shadow-lg">
                <Building2 size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[var(--legal-navy)] font-serif">Dashboard Legal Analytics</h1>
                <p className="text-sm text-[var(--legal-blue)] mt-1 font-medium">Sistema Integral de Análisis y Gestión</p>
              </div>
            </div>
          </div>
          
          {/* Enhanced Header Controls */}
          <div className="flex items-center space-x-4">
            {/* Professional Status */}
            <div className="hidden md:flex items-center space-x-4 px-4 py-2 bg-gradient-to-r from-[var(--legal-gold)]/10 to-transparent rounded-lg border border-[var(--legal-gold)]/20">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[var(--legal-gold)] rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-[var(--legal-navy)]">Sistema Activo</span>
              </div>
              <span className="text-sm font-bold text-[var(--legal-gold)]">
                {summary ? `$${summary.totalRevenue.toLocaleString()}` : "Cargando..."}
              </span>
            </div>
            
            {/* Notification Center */}
            <NotificationCenter summary={summary} specialists={specialists || []} />
            
            {/* Professional User Profile */}
            <div className="relative group">
              <button className="flex items-center space-x-3 bg-gradient-to-r from-white to-[var(--legal-gold)]/5 hover:from-[var(--legal-gold)]/10 hover:to-[var(--legal-gold)]/15 px-4 py-3 rounded-lg transition-all duration-200 border border-[var(--legal-gold)]/30 shadow-sm">
                <div className="w-9 h-9 bg-gradient-to-br from-[var(--legal-navy)] to-[var(--legal-blue)] rounded-full flex items-center justify-center shadow-md">
                  <User size={18} className="text-white" />
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-sm font-bold text-[var(--legal-navy)]">Director Ejecutivo</div>
                  <div className="text-xs text-[var(--legal-blue)] font-medium">Analytics System</div>
                </div>
                <ChevronDown size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
              </button>
              
              {/* User Dropdown (Hidden but structured) */}
              <div className="absolute right-0 top-12 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-3 border-b border-gray-100">
                  <div className="text-sm font-medium text-gray-900">Director Ejecutivo</div>
                  <div className="text-xs text-gray-500">admin@consultoria.com</div>
                </div>
                <div className="p-1">
                  <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">Mi Perfil</button>
                  <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">Configuración</button>
                  <button className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded">Cerrar Sesión</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Professional Sub-header */}
      <div className="px-6 py-3 bg-gradient-to-r from-white to-[var(--legal-gold)]/5 border-t border-[var(--legal-gold)]/20">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-3 text-[var(--legal-blue)] font-medium">
            <Building2 size={14} className="text-[var(--legal-navy)]" />
            <span>Sistema Legal Analytics</span>
            <span className="text-[var(--legal-gold)]">•</span>
            <span>Dashboard Principal</span>
            <span className="text-[var(--legal-gold)]">•</span>
            <span className="text-[var(--legal-gold)] font-semibold">Enero - Agosto 2025</span>
          </div>
          <div className="text-[var(--legal-navy)]/70 font-normal">
            Análisis Integral • {new Date().toLocaleDateString('es-ES', { month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>
    </header>
  );
}
