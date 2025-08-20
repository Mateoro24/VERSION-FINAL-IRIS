import { cn } from "@/lib/utils";
import { X, BarChart3, Users, Briefcase, GitBranch, TrendingUp, User, FileSpreadsheet, Target, Calculator, UserPlus, Brain, Zap, Award, Database, Lightbulb } from "lucide-react";

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const navigationItems = [
  {
    id: "resumen",
    label: "Resumen",
    icon: BarChart3
  },
  {
    id: "especialistas",
    label: "Especialistas",
    icon: Users
  },
  {
    id: "comparacion",
    label: "Comparación",
    icon: UserPlus
  },
  {
    id: "casos",
    label: "Registro de Leads",
    icon: Briefcase
  },
  {
    id: "crm-leads",
    label: "CRM Leads",
    icon: Database
  },
  {
    id: "pipeline",
    label: "Visualización Pipeline",
    icon: GitBranch
  },
  {
    id: "tendencias",
    label: "Tendencias",
    icon: TrendingUp
  },
  {
    id: "predictivo",
    label: "Análisis Predictivo",
    icon: Calculator
  },
  {
    id: "source-leads",
    label: "Source Leads",
    icon: Award
  },
  {
    id: "intakes",
    label: "Intakes",
    icon: FileSpreadsheet
  },
  {
    id: "performance",
    label: "Performance IA",
    icon: Brain
  },
  {
    id: "leads",
    label: "Optimizador Leads",
    icon: Zap
  },
  {
    id: "propuestas",
    label: "Propuestas Estratégicas",
    icon: Target
  },
  {
    id: "plan-accion",
    label: "Plan de Acción con IA",
    icon: Lightbulb
  },
  {
    id: "crm-sync",
    label: "Sincronización CRM",
    icon: Database
  }
];

export function Sidebar({ activeSection, setActiveSection, isOpen, setIsOpen }: SidebarProps) {
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  return (
    <aside 
      className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 sidebar-gradient text-[var(--sidebar-foreground)] transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 flex flex-col shadow-2xl",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex items-center justify-between h-16 px-6 border-b border-[var(--sidebar-border)] bg-black/10">
        <h1 className="text-xl legal-sidebar-brand">Santos Analytics</h1>
        <button 
          onClick={() => setIsOpen(false)}
          className="lg:hidden text-gray-400 hover:text-white"
        >
          <X size={20} />
        </button>
      </div>
      
      {/* Navigation Menu */}
      <nav className="mt-8 flex-1 overflow-y-auto pb-20">
        <ul className="space-y-2 px-4">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    "w-full flex items-center px-4 py-3 rounded-lg transition-all duration-300 text-left relative group",
                    isActive 
                      ? "bg-[var(--sidebar-accent)] border-l-4 border-[var(--sidebar-primary)] shadow-lg" 
                      : "hover:bg-[var(--sidebar-accent)] hover:border-l-2 hover:border-[var(--sidebar-primary)]/50"
                  )}
                >
                  <Icon 
                    size={20} 
                    className={cn(
                      "mr-3",
                      isActive ? "text-[var(--sidebar-primary)]" : "text-gray-400"
                    )} 
                  />
                  <span className={cn(
                    "font-legal transition-colors",
                    isActive ? "text-[var(--sidebar-primary)] font-semibold" : "group-hover:text-[var(--sidebar-primary)]"
                  )}>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* Professional User Profile Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[var(--sidebar-border)] bg-gradient-to-t from-black/20 to-transparent">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 bg-gradient-to-br from-[var(--sidebar-primary)] to-[var(--legal-gold)] rounded-lg flex items-center justify-center shadow-md">
            <User size={20} className="text-[var(--legal-navy)]" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">Admin Legal</p>
            <p className="text-xs text-[var(--sidebar-primary)] font-medium">Sistema Ejecutivo</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
