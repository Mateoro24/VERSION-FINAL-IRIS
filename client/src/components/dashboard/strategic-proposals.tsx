import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Lightbulb, 
  Target, 
  Users, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  Star,
  Brain,
  MessageSquare,
  BarChart3,
  Zap,
  Award
} from "lucide-react";

interface Proposal {
  id: string;
  title: string;
  description: string;
  category: 'proceso' | 'entrenamiento' | 'tecnologia' | 'analisis';
  priority: 'alta' | 'media' | 'baja';
  impact: number;
  effort: number;
  status: 'propuesta' | 'en-revision' | 'aprobada' | 'implementando';
  icon: any;
  benefits: string[];
  implementation: string[];
}

const proposals: Proposal[] = [
  {
    id: 'ai-analysis',
    title: 'Análisis IA de Razones de No Cierre',
    description: 'Sistema inteligente que analiza patrones en consultas no cerradas para identificar puntos de mejora específicos por especialista.',
    category: 'tecnologia',
    priority: 'alta',
    impact: 9,
    effort: 7,
    status: 'propuesta',
    icon: Brain,
    benefits: [
      'Identificación automática de falencias por especialista',
      'Reducción del 25% en consultas no cerradas',
      'Mejora en argumentación de pitches',
      'Análisis predictivo de probabilidad de cierre'
    ],
    implementation: [
      'Integración con base de datos de consultas',
      'Desarrollo de algoritmos de análisis de patrones',
      'Dashboard específico para cada especialista',
      'Alertas automáticas de oportunidades de mejora'
    ]
  },
  {
    id: 'pitch-optimizer',
    title: 'Optimizador de Pitches Personalizado',
    description: 'Herramienta que genera recomendaciones específicas para mejorar el pitch de cada especialista basado en su historial.',
    category: 'entrenamiento',
    priority: 'alta',
    impact: 8,
    effort: 6,
    status: 'en-revision',
    icon: MessageSquare,
    benefits: [
      'Scripts optimizados por especialista',
      'Mejora del 30% en tasa de conversión',
      'Argumentos personalizados por tipo de prospecto',
      'Seguimiento de efectividad por técnica'
    ],
    implementation: [
      'Análisis de grabaciones exitosas vs fallidas',
      'Generación de templates personalizados',
      'Sistema de scoring de argumentos',
      'Entrenamiento continuo basado en resultados'
    ]
  },
  {
    id: 'training-system',
    title: 'Sistema de Entrenamiento Adaptativo',
    description: 'Plataforma de capacitación que se adapta a las necesidades específicas identificadas en cada especialista.',
    category: 'entrenamiento',
    priority: 'alta',
    impact: 8,
    effort: 8,
    status: 'propuesta',
    icon: Users,
    benefits: [
      'Capacitación personalizada por debilidades',
      'Módulos interactivos de práctica',
      'Evaluación continua de progreso',
      'Certificaciones por competencias'
    ],
    implementation: [
      'Evaluación inicial de competencias',
      'Desarrollo de módulos específicos',
      'Sistema de gamificación',
      'Métricas de progreso en tiempo real'
    ]
  },
  {
    id: 'performance-predictor',
    title: 'Predictor de Performance Semanal',
    description: 'Sistema que predice el rendimiento semanal de cada especialista y sugiere acciones preventivas.',
    category: 'analisis',
    priority: 'media',
    impact: 7,
    effort: 6,
    status: 'propuesta',
    icon: TrendingUp,
    benefits: [
      'Predicción de metas semanales',
      'Intervención temprana en bajo rendimiento',
      'Optimización de asignación de leads',
      'Planificación proactiva de recursos'
    ],
    implementation: [
      'Modelo predictivo basado en histórico',
      'Integración con calendario y disponibilidad',
      'Sistema de alertas automáticas',
      'Dashboard de predicciones gerenciales'
    ]
  },
  {
    id: 'coaching-ai',
    title: 'Coach Virtual para Especialistas',
    description: 'Asistente IA que proporciona coaching en tiempo real durante las consultas y feedback post-consulta.',
    category: 'tecnologia',
    priority: 'media',
    impact: 7,
    effort: 9,
    status: 'propuesta',
    icon: Award,
    benefits: [
      'Coaching en tiempo real',
      'Feedback inmediato post-consulta',
      'Sugerencias de mejora específicas',
      'Desarrollo acelerado de habilidades'
    ],
    implementation: [
      'Integración con sistema de llamadas',
      'Procesamiento de lenguaje natural',
      'Base de conocimientos de mejores prácticas',
      'Interfaz de coaching discreta'
    ]
  },
  {
    id: 'quality-monitor',
    title: 'Monitor de Calidad de Prospectos',
    description: 'Sistema que evalúa automáticamente la calidad de prospectos y optimiza la asignación a especialistas.',
    category: 'proceso',
    priority: 'media',
    impact: 6,
    effort: 5,
    status: 'aprobada',
    icon: Target,
    benefits: [
      'Asignación inteligente de prospectos',
      'Mejora en calidad de leads',
      'Optimización de tiempo de especialistas',
      'Aumento en tasa de cierre general'
    ],
    implementation: [
      'Scoring automático de prospectos',
      'Algoritmo de asignación optimizada',
      'Dashboard de calidad de leads',
      'Reportes de efectividad por fuente'
    ]
  }
];

const categoryLabels = {
  proceso: 'Proceso',
  entrenamiento: 'Entrenamiento',
  tecnologia: 'Tecnología',
  analisis: 'Análisis'
};

const priorityColors = {
  alta: 'bg-red-100 text-red-800',
  media: 'bg-yellow-100 text-yellow-800',
  baja: 'bg-green-100 text-green-800'
};

const statusColors = {
  propuesta: 'bg-blue-100 text-blue-800',
  'en-revision': 'bg-orange-100 text-orange-800',
  aprobada: 'bg-green-100 text-green-800',
  implementando: 'bg-purple-100 text-purple-800'
};

const statusLabels = {
  propuesta: 'Propuesta',
  'en-revision': 'En Revisión',
  aprobada: 'Aprobada',
  implementando: 'Implementando'
};

export function StrategicProposals() {
  const getImpactEffortLabel = (impact: number, effort: number) => {
    const ratio = impact / effort;
    if (ratio >= 1.2) return { label: 'Alto Impacto', color: 'text-green-600' };
    if (ratio >= 0.8) return { label: 'Impacto Medio', color: 'text-yellow-600' };
    return { label: 'Bajo Impacto', color: 'text-red-600' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <Lightbulb className="text-yellow-500" size={28} />
            Propuestas Estratégicas
          </h2>
          <p className="text-gray-600 mt-1">
            Ideas y soluciones para optimizar el desempeño del equipo intake
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="text-sm">
            {proposals.length} propuestas activas
          </Badge>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">Propuestas</p>
              <p className="text-2xl font-bold text-blue-700">
                {proposals.filter(p => p.status === 'propuesta').length}
              </p>
            </div>
            <Clock className="text-blue-500" size={24} />
          </div>
        </Card>
        
        <Card className="p-4 bg-gradient-to-r from-orange-50 to-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-600">En Revisión</p>
              <p className="text-2xl font-bold text-orange-700">
                {proposals.filter(p => p.status === 'en-revision').length}
              </p>
            </div>
            <BarChart3 className="text-orange-500" size={24} />
          </div>
        </Card>
        
        <Card className="p-4 bg-gradient-to-r from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-600">Aprobadas</p>
              <p className="text-2xl font-bold text-green-700">
                {proposals.filter(p => p.status === 'aprobada').length}
              </p>
            </div>
            <CheckCircle className="text-green-500" size={24} />
          </div>
        </Card>
        
        <Card className="p-4 bg-gradient-to-r from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-600">Implementando</p>
              <p className="text-2xl font-bold text-purple-700">
                {proposals.filter(p => p.status === 'implementando').length}
              </p>
            </div>
            <Zap className="text-purple-500" size={24} />
          </div>
        </Card>
      </div>

      {/* Proposals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {proposals.map((proposal) => {
          const Icon = proposal.icon;
          const impactEffort = getImpactEffortLabel(proposal.impact, proposal.effort);
          
          return (
            <Card key={proposal.id} className="p-6 card-hover border-legal bg-gradient-to-br from-white/90 to-slate-50/60 backdrop-blur-sm">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl legal-shadow">
                      <Icon className="text-blue-600" size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-slate-800">
                        {proposal.title}
                      </h3>
                      <Badge variant="outline" className="mt-1">
                        {categoryLabels[proposal.category]}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge className={priorityColors[proposal.priority]}>
                      {proposal.priority.toUpperCase()}
                    </Badge>
                    <Badge className={statusColors[proposal.status]}>
                      {statusLabels[proposal.status]}
                    </Badge>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {proposal.description}
                </p>

                {/* Metrics */}
                <div className="flex items-center justify-between py-2 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Impacto</p>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={i < Math.floor(proposal.impact / 2) 
                              ? "text-yellow-400 fill-current" 
                              : "text-gray-300"}
                          />
                        ))}
                        <span className="text-xs ml-1">{proposal.impact}/10</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Esfuerzo</p>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={i < Math.floor(proposal.effort / 2) 
                              ? "text-red-400 fill-current" 
                              : "text-gray-300"}
                          />
                        ))}
                        <span className="text-xs ml-1">{proposal.effort}/10</span>
                      </div>
                    </div>
                  </div>
                  <div className={`text-xs font-medium ${impactEffort.color}`}>
                    {impactEffort.label}
                  </div>
                </div>

                {/* Benefits */}
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Beneficios Esperados:</p>
                  <ul className="space-y-1">
                    {proposal.benefits.slice(0, 3).map((benefit, index) => (
                      <li key={index} className="text-xs text-gray-600 flex items-start gap-2">
                        <CheckCircle size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <div className="pt-2 border-t border-gray-100">
                  <Button 
                    variant={proposal.status === 'propuesta' ? 'default' : 'outline'} 
                    size="sm"
                    className="w-full"
                  >
                    {proposal.status === 'propuesta' && 'Revisar Propuesta'}
                    {proposal.status === 'en-revision' && 'Ver Progreso'}
                    {proposal.status === 'aprobada' && 'Iniciar Implementación'}
                    {proposal.status === 'implementando' && 'Ver Avances'}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}