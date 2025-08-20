import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  UserPlus, 
  Filter, 
  GitBranch, 
  Users, 
  Scale, 
  CheckCircle, 
  ArrowDown,
  ArrowRight,
  Phone,
  Calendar,
  FileText,
  UserCheck,
  DollarSign,
  Building2,
  MapPin,
  Clock,
  AlertCircle,
  User,
  Briefcase,
  FileCheck,
  Target,
  Mail,
  Globe,
  ChevronRight,
  Play,
  TrendingUp,
  BarChart3,
  Zap,
  Database,
  RefreshCw,
  CheckSquare,
  XCircle,
  Timer,
  Star,
  Award,
  ThumbsUp,
  ThumbsDown
} from "lucide-react";

interface FlowStage {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<any>;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
  metrics: {
    avg_time: string;
    conversion_rate: string;
    success_factors: string[];
  };
  nextStages?: string[];
  isDecision?: boolean;
  branches?: {
    id: string;
    title: string;
    percentage: string;
    color: string;
  }[];
}

export function PipelineVisualization() {
  const [activeStage, setActiveStage] = useState<string>('generacion-lead');

  const flowStages: FlowStage[] = [
    {
      id: 'generacion-lead',
      title: 'Generación del Lead',
      subtitle: 'Captura inicial desde múltiples canales',
      icon: Zap,
      color: 'text-yellow-700',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-300',
      description: 'El lead se genera a través de 27 fuentes diferentes incluyendo Google Ads, Meta Ads, Radio, TV, Referidos, etc.',
      metrics: {
        avg_time: 'Instantáneo',
        conversion_rate: '0%',
        success_factors: [
          'Fuente claramente identificada',
          'Información de contacto básica',
          'Interés expresado inicialmente'
        ]
      },
      nextStages: ['asignacion-intake']
    },
    {
      id: 'asignacion-intake',
      title: 'Asignación a Intake Agent',
      subtitle: 'Distribución automática según disponibilidad',
      icon: UserPlus,
      color: 'text-blue-700',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-300',
      description: 'El sistema asigna automáticamente el lead a un intake agent disponible basado en carga de trabajo y especialidad.',
      metrics: {
        avg_time: '2-5 minutos',
        conversion_rate: '0%',
        success_factors: [
          'Asignación inmediata',
          'Especialista disponible',
          'Carga de trabajo equilibrada'
        ]
      },
      nextStages: ['recoleccion-datos']
    },
    {
      id: 'recoleccion-datos',
      title: 'Recolección de Datos',
      subtitle: 'Formulario estructurado paso a paso',
      icon: FileText,
      color: 'text-purple-700',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-300',
      description: 'El intake agent completa un formulario estructurado de 6 pasos para recopilar toda la información necesaria.',
      metrics: {
        avg_time: '18-25 minutos',
        conversion_rate: '0%',
        success_factors: [
          'Campos obligatorios completados',
          'Información verificada',
          'Documentos identificados'
        ]
      },
      nextStages: ['clasificacion-evaluacion']
    },
    {
      id: 'clasificacion-evaluacion',
      title: 'Clasificación y Evaluación',
      subtitle: 'Análisis de complejidad y viabilidad',
      icon: Filter,
      color: 'text-orange-700',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-300',
      description: 'Evaluación del nivel de complejidad del caso, antecedentes, documentos disponibles y capacidad de pago.',
      metrics: {
        avg_time: '12-18 minutos',
        conversion_rate: '0%',
        success_factors: [
          'Caso viable legalmente',
          'Documentos suficientes',
          'Capacidad de pago confirmada'
        ]
      },
      nextStages: ['decision-ruta'],
      isDecision: true
    },
    {
      id: 'decision-ruta',
      title: 'Decisión de Ruta',
      subtitle: 'Consulta gratuita vs consulta paga',
      icon: GitBranch,
      color: 'text-indigo-700',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-300',
      description: 'Punto crítico donde se decide si el caso va a consulta gratuita (intake) o consulta paga (abogado).',
      metrics: {
        avg_time: '3-7 minutos',
        conversion_rate: '0%',
        success_factors: [
          'Criterios claros aplicados',
          'Complejidad evaluada',
          'Expectativa del cliente'
        ]
      },
      isDecision: true,
      branches: [
        {
          id: 'consulta-gratuita',
          title: 'Consulta Gratuita',
          percentage: '0%',
          color: 'text-green-600'
        },
        {
          id: 'consulta-paga',
          title: 'Consulta Paga',
          percentage: '0%',
          color: 'text-red-600'
        }
      ],
      nextStages: ['proceso-consulta-gratuita', 'proceso-consulta-paga']
    },
    {
      id: 'proceso-consulta-gratuita',
      title: 'Consulta Gratuita',
      subtitle: 'Atención con Intake Agent especializado',
      icon: Users,
      color: 'text-green-700',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-300',
      description: 'Consulta sin costo con intake agent capacitado para casos estándar y evaluación inicial.',
      metrics: {
        avg_time: '35-50 minutos',
        conversion_rate: '0%',
        success_factors: [
          'Expectativas claras',
          'Proceso bien explicado',
          'Confianza establecida'
        ]
      },
      nextStages: ['seguimiento-post-consulta']
    },
    {
      id: 'proceso-consulta-paga',
      title: 'Consulta Paga',
      subtitle: 'Atención con Abogado especializado',
      icon: Scale,
      color: 'text-red-700',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-300',
      description: 'Consulta de pago ($150-$300) con abogado para casos complejos que requieren experiencia legal especializada.',
      metrics: {
        avg_time: '50-75 minutos',
        conversion_rate: '0%',
        success_factors: [
          'Análisis legal profundo',
          'Estrategia clara definida',
          'Valor percibido alto'
        ]
      },
      nextStages: ['seguimiento-post-consulta']
    },
    {
      id: 'seguimiento-post-consulta',
      title: 'Seguimiento Post-Consulta',
      subtitle: 'Acciones y seguimiento personalizado',
      icon: UserCheck,
      color: 'text-teal-700',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-300',
      description: 'Seguimiento sistemático dentro de 24-48 horas para confirmar decisión y próximos pasos.',
      metrics: {
        avg_time: '8-12 minutos',
        conversion_rate: '0%',
        success_factors: [
          'Seguimiento oportuno',
          'Claridad en próximos pasos',
          'Resolución de dudas'
        ]
      },
      nextStages: ['resultado-final']
    },
    {
      id: 'resultado-final',
      title: 'Resultado Final',
      subtitle: 'Conversión y cierre del proceso',
      icon: Target,
      color: 'text-green-800',
      bgColor: 'bg-green-100',
      borderColor: 'border-green-400',
      description: 'Estado final del lead: Convertido, En proceso, Perdido, No calificado o Referido.',
      metrics: {
        avg_time: '1-3 días',
        conversion_rate: '0%',
        success_factors: [
          'Expectativas cumplidas',
          'Precio competitivo',
          'Confianza en el proceso'
        ]
      },
      branches: [
        {
          id: 'convertido',
          title: 'Convertido',
          percentage: '0%',
          color: 'text-green-600'
        },
        {
          id: 'perdido',
          title: 'Perdido',
          percentage: '0%',
          color: 'text-red-600'
        },
        {
          id: 'proceso',
          title: 'En Proceso',
          percentage: '100%',
          color: 'text-yellow-600'
        }
      ]
    }
  ];

  const renderFlowConnection = (currentIndex: number, isDecision = false, branches?: any[]) => {
    if (currentIndex === flowStages.length - 1) return null;

    if (isDecision && branches) {
      return (
        <div className="flex justify-center my-6">
          <div className="relative">
            <div className="flex gap-8">
              {branches.map((branch, index) => (
                <div key={branch.id} className="flex flex-col items-center">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    branch.color === 'text-green-600' ? 'bg-green-100 text-green-700' :
                    branch.color === 'text-red-600' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {branch.percentage}
                  </div>
                  <ArrowDown size={20} className="text-gray-400 mt-2" />
                  <div className={`text-sm font-medium mt-1 ${branch.color}`}>
                    {branch.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="flex justify-center my-6">
        <ArrowDown size={24} className="text-gray-400" />
      </div>
    );
  };

  const getStageMetrics = (stage: FlowStage) => {
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-white rounded-lg border">
            <div className="text-sm text-gray-500">Tiempo Promedio</div>
            <div className="text-lg font-bold text-[var(--legal-navy)]">{stage.metrics.avg_time}</div>
          </div>
          <div className="text-center p-3 bg-white rounded-lg border">
            <div className="text-sm text-gray-500">Tasa de Éxito</div>
            <div className="text-lg font-bold text-green-600">{stage.metrics.conversion_rate}</div>
          </div>
        </div>
        <div>
          <div className="text-sm font-medium text-gray-700 mb-2">Factores de Éxito:</div>
          <ul className="space-y-1">
            {stage.metrics.success_factors.map((factor, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                <CheckSquare size={12} className="text-green-500 flex-shrink-0" />
                {factor}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const activeStageData = flowStages.find(stage => stage.id === activeStage) || flowStages[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--legal-navy)] to-[var(--legal-blue)] rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
              <TrendingUp size={32} />
              Visualización del Pipeline Santos Law PA
            </h2>
            <p className="text-blue-100 text-lg">
              Flujo visual completo del proceso desde generación hasta conversión final
            </p>
          </div>
          <div className="text-right">
            <div className="text-lg text-[var(--legal-gold)] font-bold">8 Etapas</div>
            <div className="text-sm text-blue-200">Proceso Optimizado</div>
          </div>
        </div>
      </div>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="legal-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tasa Conversión Global</p>
                <p className="text-2xl font-bold text-gray-400">0%</p>
              </div>
              <TrendingUp size={24} className="text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="legal-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tiempo Promedio</p>
                <p className="text-2xl font-bold text-[var(--legal-navy)]">2-4 días</p>
              </div>
              <Timer size={24} className="text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="legal-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Leads Activos</p>
                <p className="text-2xl font-bold text-yellow-600">0</p>
              </div>
              <Database size={24} className="text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="legal-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Satisfacción</p>
                <p className="text-2xl font-bold text-gray-400">0/5</p>
              </div>
              <Star size={24} className="text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Flow Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Flow Steps */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="legal-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[var(--legal-navy)]">
                <GitBranch size={20} />
                Flujo del Proceso Completo
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {flowStages.map((stage, index) => {
                  const Icon = stage.icon;
                  const isActive = activeStage === stage.id;

                  return (
                    <div key={stage.id}>
                      {/* Stage Card */}
                      <Card 
                        className={`cursor-pointer transition-all duration-300 ${
                          isActive 
                            ? `${stage.borderColor} border-2 shadow-lg ${stage.bgColor}` 
                            : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                        }`}
                        onClick={() => setActiveStage(stage.id)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-full ${stage.bgColor} ${stage.borderColor} border`}>
                              <Icon size={24} className={stage.color} />
                            </div>
                            <div className="flex-1">
                              <h3 className={`text-lg font-bold ${stage.color}`}>{stage.title}</h3>
                              <p className="text-sm text-gray-600">{stage.subtitle}</p>
                              <div className="flex gap-4 mt-2">
                                <Badge variant="outline" className="text-xs">
                                  ⏱️ {stage.metrics.avg_time}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  📈 {stage.metrics.conversion_rate}
                                </Badge>
                              </div>
                            </div>
                            <ChevronRight size={20} className="text-gray-400" />
                          </div>
                        </CardContent>
                      </Card>

                      {/* Flow Connection */}
                      {renderFlowConnection(index, stage.isDecision, stage.branches)}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stage Details Panel */}
        <div className="space-y-4">
          <Card className="legal-card sticky top-4">
            <CardHeader className={`${activeStageData.bgColor} ${activeStageData.borderColor} border-b-2`}>
              <CardTitle className={`flex items-center gap-3 ${activeStageData.color}`}>
                <activeStageData.icon size={24} />
                <div>
                  <div className="text-lg font-bold">{activeStageData.title}</div>
                  <div className="text-sm font-normal text-gray-600">{activeStageData.subtitle}</div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div>
                <h4 className="font-semibold text-[var(--legal-navy)] mb-2">Descripción</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {activeStageData.description}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-[var(--legal-navy)] mb-2">Métricas</h4>
                {getStageMetrics(activeStageData)}
              </div>

              {activeStageData.branches && (
                <div>
                  <h4 className="font-semibold text-[var(--legal-navy)] mb-2">Distribución</h4>
                  <div className="space-y-2">
                    {activeStageData.branches.map(branch => (
                      <div key={branch.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm">{branch.title}</span>
                        <Badge className={`${
                          branch.color === 'text-green-600' ? 'bg-green-100 text-green-700' :
                          branch.color === 'text-red-600' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {branch.percentage}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Key Insights */}
          <Card className="legal-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[var(--legal-navy)]">
                <BarChart3 size={20} />
                Insights Clave
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <ThumbsUp size={16} className="text-green-600" />
                    <span className="text-sm font-medium text-green-800">Fortalezas</span>
                  </div>
                  <p className="text-xs text-green-700">
                    Sistema listo para iniciar operaciones
                  </p>
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertCircle size={16} className="text-yellow-600" />
                    <span className="text-sm font-medium text-yellow-800">Oportunidades</span>
                  </div>
                  <p className="text-xs text-yellow-700">
                    Implementar sistema de seguimiento desde el inicio
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Target size={16} className="text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">Recomendación</span>
                  </div>
                  <p className="text-xs text-blue-700">
                    Capacitar equipo en proceso estructurado
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4">
        <Button className="bg-[var(--legal-navy)] hover:bg-[var(--legal-blue)] text-white">
          <FileText size={18} className="mr-2" />
          Generar Reporte Completo
        </Button>
        <Button variant="outline" className="border-[var(--legal-gold)] text-[var(--legal-navy)]">
          <RefreshCw size={18} className="mr-2" />
          Actualizar Métricas
        </Button>
      </div>
    </div>
  );
}