import { useState } from "react";
import { Brain, Target, TrendingUp, Users, DollarSign, MessageSquare, Calendar, AlertCircle, CheckCircle, ArrowRight, Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StrategyStep {
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
  timeline: string;
  status: "pending" | "in-progress" | "completed";
  tasks: string[];
}

interface StrategicArea {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  strategies: StrategyStep[];
}

export function StrategicActionPlan() {
  const [selectedArea, setSelectedArea] = useState<string>("ia-analytics");

  const strategicAreas: { [key: string]: StrategicArea } = {
    "ia-analytics": {
      title: "Análisis de Razones de No Cierre con IA",
      description: "Sistema inteligente para identificar y analizar las razones específicas por las que no cerramos leads y cómo mejorarlas",
      icon: Brain,
      color: "purple",
      strategies: [
        {
          title: "Análisis de Patrones de No Cierre",
          description: "IA que identifica patrones comunes en consultas no cerradas, categorizando objeciones y puntos de fricción por especialista",
          impact: "high",
          timeline: "30 días",
          status: "pending",
          tasks: [
            "Implementar transcripción automática de consultas no cerradas",
            "Desarrollar categorización inteligente de objeciones (precio, tiempo, confianza, etc.)",
            "Crear dashboard de análisis de falencias por especialista",
            "Generar alertas de patrones negativos recurrentes"
          ]
        },
        {
          title: "Análisis Predictivo de Probabilidad de Cierre",
          description: "Modelo de IA que evalúa en tiempo real la probabilidad de cierre durante la consulta basado en indicadores verbales y contextuales",
          impact: "high",
          timeline: "45 días",
          status: "pending",
          tasks: [
            "Recopilar datos históricos de conversión por especialista (completado)",
            "Desarrollar modelo de scoring en tiempo real durante consultas",
            "Crear alertas para intervenir en consultas con baja probabilidad",
            "Implementar sugerencias automáticas de técnicas de cierre"
          ]
        },
        {
          title: "Análisis de Sentiment y Emociones en Consultas",
          description: "IA que detecta el estado emocional del prospect durante la consulta para ajustar el pitch en tiempo real",
          impact: "medium",
          timeline: "60 días",
          status: "pending",
          tasks: [
            "Implementar análisis de sentiment en tiempo real",
            "Desarrollar detección de señales de compra vs. resistencia",
            "Crear sistema de coaching en vivo para especialistas",
            "Generar reportes de mejores momentos para el cierre"
          ]
        }
      ]
    },
    "team-training": {
      title: "Capacitación Inteligente del Equipo Intake",
      description: "Sistema de entrenamiento con IA para mejorar pitches, técnicas de cierre y performance individual de cada especialista",
      icon: Users,
      color: "blue",
      strategies: [
        {
          title: "Análisis de Pitch y Mejora Continua",
          description: "IA que analiza las técnicas de pitch de cada especialista, identifica áreas de mejora y sugiere optimizaciones personalizadas",
          impact: "high",
          timeline: "21 días",
          status: "in-progress",
          tasks: [
            "Implementar grabación y análisis automático de consultas ✓",
            "Desarrollar sistema de scoring de técnicas de pitch",
            "Crear biblioteca de mejores prácticas por tipo de caso",
            "Generar planes de mejora personalizados por especialista"
          ]
        },
        {
          title: "Simulador de Objeciones con IA",
          description: "Sistema de entrenamiento que simula diferentes tipos de prospects y sus objeciones para practicar técnicas de manejo",
          impact: "high",
          timeline: "35 días",
          status: "pending",
          tasks: [
            "Crear base de datos de objeciones comunes categorizada",
            "Desarrollar simulador interactivo de consultas",
            "Implementar feedback automático sobre manejo de objeciones",
            "Establecer sistema de gamificación para práctica continua"
          ]
        },
        {
          title: "Coaching en Tiempo Real",
          description: "Asistente de IA que proporciona sugerencias discretas durante consultas en vivo basado en el análisis del momento",
          impact: "medium",
          timeline: "45 días",
          status: "pending",
          tasks: [
            "Desarrollar sistema de análisis de conversación en tiempo real",
            "Crear alertas silenciosas para momentos de cierre",
            "Implementar sugerencias contextuales basadas en perfil del prospect",
            "Establecer métricas de éxito del coaching en vivo"
          ]
        }
      ]
    },
    "performance-optimization": {
      title: "Identificación de Falencias y Mejora Individual",
      description: "Sistema completo para identificar las debilidades específicas de cada especialista y crear planes de mejora focalizados",
      icon: TrendingUp,
      color: "green",
      strategies: [
        {
          title: "Matriz de Falencias por Especialista",
          description: "Análisis detallado que identifica las debilidades específicas de cada miembro del equipo en diferentes aspectos del proceso de cierre",
          impact: "high",
          timeline: "28 días",
          status: "in-progress",
          tasks: [
            "Desarrollar métricas de comparación equilibradas por especialista ✓",
            "Crear análisis de puntos débiles individuales (rapport, manejo de objeciones, cierre)",
            "Implementar sistema de alertas por falencias críticas",
            "Generar planes de desarrollo individual automatizados"
          ]
        },
        {
          title: "Análisis de Momentos Críticos de Pérdida",
          description: "IA que identifica exactamente en qué momento se pierde al prospect durante la consulta y por qué razones específicas",
          impact: "high",
          timeline: "35 días",
          status: "pending",
          tasks: [
            "Implementar análisis de timeline de consulta con puntos de pérdida",
            "Desarrollar categorización de razones de abandono (precio, confianza, urgencia, etc.)",
            "Crear heatmap de momentos críticos por especialista",
            "Establecer protocolos de recuperación automática"
          ]
        },
        {
          title: "Benchmarking Inteligente y Mentorías",
          description: "Sistema que conecta automáticamente especialistas con bajo rendimiento con top performers para mentorías dirigidas",
          impact: "medium",
          timeline: "42 días",
          status: "pending",
          tasks: [
            "Crear algoritmo de matching mentor-mentee basado en fortalezas/debilidades",
            "Desarrollar sistema de seguimiento de progreso de mentorías",
            "Implementar gamificación saludable con incentivos por mejora",
            "Establecer métricas de éxito de programas de mentoría"
          ]
        }
      ]
    },
    "revenue-intelligence": {
      title: "Inteligencia de Ingresos",
      description: "Maximización de ingresos mediante análisis inteligente de pricing y upselling",
      icon: DollarSign,
      color: "yellow",
      strategies: [
        {
          title: "Optimización Dinámica de Precios",
          description: "IA que sugiere precios óptimos basado en perfil del cliente, urgencia del caso y capacidad de pago",
          impact: "high",
          timeline: "40 días",
          status: "pending",
          tasks: [
            "Desarrollar modelo de pricing inteligente",
            "Crear análisis de elasticidad de demanda",
            "Implementar sugerencias de upselling contextuales",
            "Establecer alertas de oportunidades perdidas"
          ]
        }
      ]
    }
  };

  const currentArea = strategicAreas[selectedArea];

  const getImpactColor = (impact: StrategyStep["impact"]) => {
    switch (impact) {
      case "high": return "text-red-600 bg-red-100";
      case "medium": return "text-yellow-600 bg-yellow-100";
      case "low": return "text-green-600 bg-green-100";
    }
  };

  const getStatusColor = (status: StrategyStep["status"]) => {
    switch (status) {
      case "completed": return "text-green-600 bg-green-100";
      case "in-progress": return "text-blue-600 bg-blue-100";
      case "pending": return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="space-y-6" data-testid="strategic-action-plan">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Lightbulb className="h-6 w-6" />
          <h2 className="text-2xl font-bold">Plan de Acción Estratégico con IA</h2>
        </div>
        <p className="text-purple-100">
          Propuesta completa de implementación de inteligencia artificial para optimizar operaciones y maximizar resultados
        </p>
      </div>

      {/* Strategic Areas Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(strategicAreas).map(([key, area]) => {
          const Icon = area.icon;
          const isSelected = selectedArea === key;
          
          return (
            <Card
              key={key}
              className={`p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${
                isSelected 
                  ? `ring-2 ring-${area.color}-500 bg-${area.color}-50` 
                  : 'hover:shadow-lg'
              }`}
              onClick={() => setSelectedArea(key)}
              data-testid={`area-${key}`}
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon className={`h-5 w-5 text-${area.color}-600`} />
                <span className="font-medium text-sm">{area.title}</span>
              </div>
              <p className="text-xs text-gray-600 line-clamp-2">{area.description}</p>
            </Card>
          );
        })}
      </div>

      {/* Selected Area Detail */}
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <currentArea.icon className={`h-6 w-6 text-${currentArea.color}-600`} />
            <div>
              <h3 className="text-xl font-bold text-gray-900">{currentArea.title}</h3>
              <p className="text-gray-600">{currentArea.description}</p>
            </div>
          </div>

          {/* Strategies */}
          <div className="space-y-6">
            {currentArea.strategies.map((strategy, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{strategy.title}</h4>
                    <p className="text-gray-700 mb-3">{strategy.description}</p>
                    
                    {/* Strategy Metadata */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getImpactColor(strategy.impact)}`}>
                        Impacto {strategy.impact === "high" ? "Alto" : strategy.impact === "medium" ? "Medio" : "Bajo"}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(strategy.status)}`}>
                        {strategy.status === "completed" ? "Completado" : 
                         strategy.status === "in-progress" ? "En Progreso" : 
                         "Pendiente"}
                      </span>
                      <span className="px-2 py-1 text-xs font-medium rounded-full text-blue-600 bg-blue-100">
                        <Calendar className="h-3 w-3 inline mr-1" />
                        {strategy.timeline}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tasks Breakdown */}
                <div className="space-y-2">
                  <h5 className="font-medium text-gray-900 mb-2">Tareas de Implementación:</h5>
                  {strategy.tasks.map((task, taskIndex) => (
                    <div key={taskIndex} className="flex items-start gap-2">
                      {task.includes("✓") ? (
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <div className="h-4 w-4 border border-gray-300 rounded-full mt-0.5 flex-shrink-0" />
                      )}
                      <span className={`text-sm ${task.includes("✓") ? "text-green-700 line-through" : "text-gray-700"}`}>
                        {task.replace(" ✓", "")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Implementation Roadmap */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-6">
            <ArrowRight className="h-5 w-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Roadmap de Implementación</h3>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
                <span className="font-medium text-purple-800">Fase 1: Fundamentos (Mes 1)</span>
              </div>
              <p className="text-purple-700 text-sm ml-4">
                Configuración de infraestructura de datos y análisis predictivo básico de leads.
                Implementación de pipeline automatizado de seguimiento.
              </p>
            </div>
            
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                <span className="font-medium text-blue-800">Fase 2: Inteligencia Avanzada (Mes 2)</span>
              </div>
              <p className="text-blue-700 text-sm ml-4">
                Análisis de sentimiento en consultas y optimización automática de fuentes pagas.
                Coach virtual para especialistas.
              </p>
            </div>
            
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-2 w-2 bg-green-600 rounded-full"></div>
                <span className="font-medium text-green-800">Fase 3: Optimización Total (Mes 3)</span>
              </div>
              <p className="text-green-700 text-sm ml-4">
                Pricing dinámico basado en IA y sistemas completos de revenue intelligence.
                Integración completa y optimización continua.
              </p>
            </div>
          </div>
        </div>

        {/* Expected ROI */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-900">Retorno de Inversión Esperado</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-white rounded-lg border">
              <div className="text-2xl font-bold text-green-600 mb-1">+35%</div>
              <div className="text-sm text-gray-600">Mejora en tasa de cierre</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border">
              <div className="text-2xl font-bold text-blue-600 mb-1">+40%</div>
              <div className="text-sm text-gray-600">Mejora en técnicas de pitch</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border">
              <div className="text-2xl font-bold text-purple-600 mb-1">-60%</div>
              <div className="text-sm text-gray-600">Reducción de falencias identificadas</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border">
              <div className="text-2xl font-bold text-orange-600 mb-1">+45%</div>
              <div className="text-sm text-gray-600">Mejora en coaching del equipo</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}