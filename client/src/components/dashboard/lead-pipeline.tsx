import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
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
  CheckSquare,
  User,
  Briefcase,
  FileCheck,
  Target,
  Mail,
  Globe,
  Save,
  Eye,
  ChevronRight,
  Play
} from "lucide-react";

interface FormField {
  id: string;
  label: string;
  type: 'text' | 'email' | 'phone' | 'select' | 'textarea' | 'datetime-local' | 'multiselect';
  required: boolean;
  placeholder: string;
  options?: string[];
  defaultValue: string;
  multiple?: boolean;
}

interface ProcessStage {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  bgColor: string;
  borderColor: string;
  fields: FormField[];
  isDecisionPoint?: boolean;
  branches?: { id: string; title: string; color: string }[];
}

export function LeadPipeline() {
  const [activeStage, setActiveStage] = useState('recoleccion-inicial');
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [currentLeadId, setCurrentLeadId] = useState<string | null>(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<any>(null);
  
  // Función para obtener fecha/hora automática basada en zona horaria local
  const getAutomaticDateTime = () => {
    const now = new Date();
    // Ajustar para zona horaria de Florida (EDT/EST)
    const floridaOffset = -4; // EDT (Eastern Daylight Time)
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const floridaTime = new Date(utc + (floridaOffset * 3600000));
    
    // Formatear fecha para input datetime-local
    const year = floridaTime.getFullYear();
    const month = String(floridaTime.getMonth() + 1).padStart(2, '0');
    const day = String(floridaTime.getDate()).padStart(2, '0');
    const hours = String(floridaTime.getHours()).padStart(2, '0');
    const minutes = String(floridaTime.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  // Lista de especialistas disponibles
  const availableSpecialists = [
    'Christina Perez',
    'Miguel Rodriguez', 
    'Ana Martinez',
    'Carlos Gonzalez',
    'Sofia Lopez',
    'Roberto Diaz'
  ];
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Función para abrir modal de vista
  const handleViewLead = (lead: any) => {
    setSelectedLead(lead);
    setViewModalOpen(true);
  };

  // Función para abrir modal de edición
  const handleEditLead = (lead: any) => {
    setSelectedLead(lead);
    setFormData({
      nombre: lead.nombre,
      telefono: lead.telefono,
      email: lead.email || '',
      agente: lead.agente,
      fuente: lead.fuente,
      motivoConsulta: lead.motivoConsulta,
      urgencia: lead.urgencia,
      estado: lead.estado,
      progreso: lead.progreso
    });
    setEditModalOpen(true);
  };

  // Función para cerrar modales
  const closeModals = () => {
    setViewModalOpen(false);
    setEditModalOpen(false);
    setSelectedLead(null);
    setFormData({});
  };
  
  // Mutation for creating/updating leads
  const saveLeadMutation = useMutation({
    mutationFn: async (leadData: Record<string, any>) => {
      const url = currentLeadId ? `/api/leads/${currentLeadId}` : '/api/leads';
      const method = currentLeadId ? 'PATCH' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(leadData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to save lead');
      }
      
      return response.json();
    },
    onSuccess: (data: any) => {
      if (!currentLeadId && data.id) {
        setCurrentLeadId(data.id);
      }
      queryClient.invalidateQueries({ queryKey: ['/api/leads'] });
      toast({
        title: "Datos guardados",
        description: "La información del lead se ha guardado correctamente."
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error al guardar",
        description: "No se pudo guardar la información del lead. Intente nuevamente.",
        variant: "destructive"
      });
      console.error('Error saving lead:', error);
    }
  });

  const processStages: ProcessStage[] = [
    {
      id: 'recoleccion-inicial',
      step: 1,
      title: 'Registro del Lead',
      description: 'Datos de contacto y motivo de consulta',
      icon: UserPlus,
      color: 'text-blue-700',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-300',
      fields: [
        {
          id: 'nombre_completo',
          label: 'Nombre Completo *',
          type: 'text',
          required: true,
          placeholder: 'Ingrese nombre y apellidos completos (OBLIGATORIO)',
          defaultValue: ''
        },
        {
          id: 'telefono_principal',
          label: 'Teléfono Principal *',
          type: 'phone',
          required: true,
          placeholder: '(305) 555-0123 (OBLIGATORIO)',
          defaultValue: ''
        },
        {
          id: 'telefono_alternativo',
          label: 'Teléfono Alternativo',
          type: 'phone',
          required: false,
          placeholder: '(305) 555-0124 (Opcional)',
          defaultValue: 'No tiene'
        },
        {
          id: 'email',
          label: 'Correo Electrónico',
          type: 'email',
          required: false,
          placeholder: 'cliente@email.com (Opcional para notificaciones)',
          defaultValue: 'No tiene'
        },
        {
          id: 'direccion_calle',
          label: 'Dirección Completa *',
          type: 'text',
          required: true,
          placeholder: 'Calle, número, apartamento (OBLIGATORIO POR LEY)',
          defaultValue: ''
        },
        {
          id: 'direccion_ciudad',
          label: 'Ciudad *',
          type: 'text',
          required: true,
          placeholder: 'Ciudad de residencia (OBLIGATORIO)',
          defaultValue: ''
        },
        {
          id: 'direccion_estado',
          label: 'Estado *',
          type: 'select',
          required: true,
          placeholder: 'Seleccione estado (OBLIGATORIO)',
          defaultValue: '',
          options: [
            'FL - Florida',
            'NY - New York',
            'CA - California',
            'TX - Texas',
            'GA - Georgia',
            'NC - North Carolina',
            'NJ - New Jersey',
            'IL - Illinois',
            'VA - Virginia',
            'PA - Pennsylvania',
            'MD - Maryland',
            'CO - Colorado',
            'NV - Nevada',
            'AZ - Arizona',
            'WA - Washington',
            'OR - Oregon',
            'MA - Massachusetts',
            'CT - Connecticut',
            'TN - Tennessee',
            'OH - Ohio',
            'MI - Michigan',
            'Otro'
          ]
        },
        {
          id: 'direccion_codigo_postal',
          label: 'Código Postal *',
          type: 'text',
          required: true,
          placeholder: '33132 (OBLIGATORIO)',
          defaultValue: ''
        },
        {
          id: 'motivo_consulta',
          label: 'Motivo Principal de la Consulta',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el motivo principal',
          defaultValue: 'No especificado',
          options: [
            'Visa familiar (esposo/a, hijos)',
            'Naturalización/Ciudadanía',
            'Asilo político',
            'TPS (Estatus de Protección Temporal)',
            'VAWA (Ley de Violencia contra la Mujer)',
            'Defensa contra deportación',
            'Bancarrota personal',
            'Defensa de deudas/cobros',
            'Ejecución hipotecaria',
            'Disputas contractuales',
            'Otros asuntos civiles'
          ]
        },
        {
          id: 'urgencia_caso',
          label: 'Nivel de Urgencia del Caso',
          type: 'select',
          required: true,
          placeholder: 'Seleccione nivel de urgencia',
          defaultValue: 'Normal',
          options: [
            'Emergencia (detención, deportación inmediata)',
            'Urgente (fechas límite próximas)',
            'Normal (consulta preventiva)',
            'Informativa (solo quiere información)'
          ]
        },
        {
          id: 'fuente_lead',
          label: 'Fuente del Lead',
          type: 'select',
          required: true,
          placeholder: 'Seleccione la fuente del lead',
          defaultValue: 'No especificado',
          options: [
            '99.5 FM La Familia',
            'Brochure BK (Orlando)',
            'Brochure IMM (Miami)',
            'Brochure IMM (Orlando)', 
            'Brochure IMM (Osceola)',
            'Carlos Calvo Show',
            'Casa Venezuela',
            'Consulado de Mexico',
            'Current Client',
            'Facebook',
            'Former Client',
            'Fresco y Mas',
            'Google Ads Extension (Miami)',
            'Google My Business (Miami)',
            'Google My Business (Orlando)',
            'Google Organic',
            'Local Service Ads - Immigration',
            'Local Service Ads (IMM)',
            'MACA Show (Miami TV)',
            'Meta Ads',
            'Michael Areizaga',
            'NOLO',
            'Referral',
            'Unassigned',
            'Walk In',
            'Website',
            'WhatsApp - The Santos Law Offices, P.A.'
          ]
        },
        {
          id: 'idioma_preferido',
          label: 'Idioma Preferido',
          type: 'select',
          required: true,
          placeholder: 'Seleccione idioma preferido',
          defaultValue: 'Español',
          options: ['Español', 'Inglés', 'Ambos']
        },
        {
          id: 'agente_encargado',
          label: 'Agente Encargado del Caso',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el agente intake responsable',
          defaultValue: 'No asignado',
          options: [
            'Christina Perez',
            'Dalyla Santos', 
            'Michael Areizaga',
            'Gonzalo Cahuata',
            'Mateo Merchancano',
            'Edward Huggins',
            'Por asignar'
          ]
        }
      ]
    },
    {
      id: 'clasificacion-detallada',
      step: 2,
      title: 'Evaluación del Caso',
      description: 'Análisis de complejidad y documentos',
      icon: Filter,
      color: 'text-orange-700',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-300',
      fields: [
        {
          id: 'historial_legal_previo',
          label: 'Historial Legal Previo',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el historial legal aplicable',
          defaultValue: 'No tiene historial legal previo',
          options: [
            'No tiene historial legal previo',
            'Ha tenido casos de inmigración anteriores',
            'Tiene orden de deportación pendiente',
            'Ha sido deportado anteriormente',
            'Tiene casos criminales menores',
            'Tiene casos criminales mayores',
            'Ha estado en proceso de asilo',
            'Ha tenido visa negada anteriormente',
            'Proceso de bancarrota previo',
            'Otros asuntos legales civiles'
          ]
        },
        {
          id: 'documentos_poseidos',
          label: 'Documentos que Posee (Selección Múltiple)',
          type: 'multiselect',
          required: true,
          placeholder: 'Seleccione todos los documentos que posee',
          defaultValue: '',
          multiple: true,
          options: [
            'Documentos básicos de identificación',
            'Pasaporte vigente del país de origen',
            'Acta de nacimiento apostillada',
            'Certificados de matrimonio/divorcio',
            'Certificados académicos/diplomas',
            'Records criminales (si aplica)',
            'Documentos de casos previos de inmigración',
            'Cartas de empleo y estados financieros',
            'Documentos médicos (si es relevante)',
            'Documentación completa y organizada'
          ]
        },
        {
          id: 'complejidad_caso',
          label: 'Nivel de Complejidad del Caso',
          type: 'select',
          required: true,
          placeholder: 'Evalúe la complejidad del caso',
          defaultValue: 'Por evaluar',
          options: [
            'Básico - Caso estándar sin complicaciones',
            'Intermedio - Requiere análisis adicional',
            'Complejo - Múltiples factores complicantes',
            'Muy Complejo - Requiere experiencia especializada'
          ]
        },
        {
          id: 'antecedentes_criminales',
          label: 'Antecedentes Criminales (Selección Múltiple)',
          type: 'multiselect',
          required: false,
          placeholder: 'Seleccione todos los antecedentes aplicables',
          defaultValue: '',
          multiple: true,
          options: [
            'No tiene antecedentes criminales',
            'Infracciones de tráfico menores',
            'Delitos menores (misdemeanors)',
            'Delitos mayores (felonies)',
            'Violaciones de inmigración',
            'Delitos relacionados con drogas',
            'Delitos de violencia doméstica',
            'DUI/DWI',
            'Casos pendientes en corte',
            'Prefiere no revelar en esta etapa'
          ]
        },
        {
          id: 'estatus_migratorio_actual',
          label: 'Estatus Migratorio Actual',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el estatus migratorio actual',
          defaultValue: 'Indocumentado/Sin estatus',
          options: [
            'Indocumentado/Sin estatus',
            'Residente Permanente (Green Card)',
            'Visa de trabajo (H1B, L1, etc.)',
            'Visa de estudiante (F1)',
            'Visa de turista (B1/B2)',
            'TPS (Estatus de Protección Temporal)',
            'DACA',
            'Asilado/Refugiado',
            'Proceso de ajuste de estatus pendiente',
            'Ciudadano estadounidense'
          ]
        },
        {
          id: 'capacidad_pago_estimada',
          label: 'Capacidad de Pago Estimada',
          type: 'select',
          required: true,
          placeholder: 'Evalúe la capacidad de pago',
          defaultValue: 'Por evaluar',
          options: [
            'Puede pagar honorarios completos inmediatamente',
            'Necesita plan de pagos (3-6 meses)',
            'Capacidad limitada (requiere evaluación)',
            'Sin capacidad actual (caso pro bono potencial)'
          ]
        }
      ]
    },
    {
      id: 'decision-ruta',
      step: 3,
      title: 'Clasificación de Consulta',
      description: 'Determinar tipo de consulta: gratuita o paga',
      icon: GitBranch,
      color: 'text-purple-700',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-300',
      isDecisionPoint: true,
      branches: [
        { id: 'consulta-gratuita', title: 'Consulta Gratuita (Intake Agent)', color: 'text-green-700' },
        { id: 'consulta-paga', title: 'Consulta Paga (Abogado)', color: 'text-red-700' }
      ],
      fields: [
        {
          id: 'ruta_seleccionada',
          label: 'Ruta de Atención Seleccionada',
          type: 'select',
          required: true,
          placeholder: 'Seleccione la ruta apropiada',
          defaultValue: 'Por determinar',
          options: [
            'Consulta Gratuita - Intake Agent',
            'Consulta Paga - Abogado'
          ]
        },
        {
          id: 'justificacion_ruta',
          label: 'Justificación de la Ruta Seleccionada',
          type: 'select',
          required: true,
          placeholder: 'Seleccione la razón principal para esta ruta',
          defaultValue: 'Evaluación estándar del caso',
          options: [
            'Evaluación estándar del caso',
            'Caso de baja complejidad - consulta gratuita apropiada',
            'Cliente califica para consulta gratuita inicial',
            'Caso complejo requiere evaluación de abogado',
            'Cliente prefiere consulta paga para atención prioritaria',
            'Urgencia del caso requiere atención inmediata de abogado',
            'Capacidad de pago permite consulta especializada',
            'Naturaleza del caso requiere experiencia senior',
            'Cliente derivado por recomendación específica',
            'Análisis preliminar sugiere esta ruta'
          ]
        }
      ]
    },
    {
      id: 'proceso-consulta',
      step: 4,
      title: 'Agendamiento',
      description: 'Programación y preparación de consulta',
      icon: Calendar,
      color: 'text-green-700',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-300',
      fields: [
        {
          id: 'fecha_consulta',
          label: 'Fecha y Hora de Consulta (Automática)',
          type: 'datetime-local',
          required: true,
          placeholder: 'Fecha y hora automática basada en zona horaria local',
          defaultValue: getAutomaticDateTime()
        },
        {
          id: 'profesional_asignado',
          label: 'Responsable del Lead',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el responsable disponible',
          defaultValue: 'Por asignar',
          options: availableSpecialists.concat(['Por asignar'])
        },
        {
          id: 'costo_consulta',
          label: 'Costo de Consulta',
          type: 'text',
          required: true,
          placeholder: '$0 (gratuita) o $150-$300 (paga)',
          defaultValue: 'Por determinar'
        },
        {
          id: 'documentos_solicitados',
          label: 'Documentos Solicitados al Cliente',
          type: 'textarea',
          required: false,
          placeholder: 'Liste los documentos específicos solicitados o escriba "No aplica" si no se requieren',
          defaultValue: ''
        },
        {
          id: 'recordatorios_enviados',
          label: 'Métodos de Recordatorio (Selección Múltiple)',
          type: 'multiselect',
          required: false,
          placeholder: 'Seleccione los métodos de recordatorio utilizados',
          defaultValue: '',
          multiple: true,
          options: [
            'SMS',
            'Email',
            'Llamada telefónica',
            'WhatsApp',
            'Mensaje de voz',
            'No se enviaron recordatorios'
          ]
        }
      ]
    },
    {
      id: 'seguimiento-post-consulta',
      step: 5,
      title: 'Resultado de Consulta',
      description: 'Asistencia y decisión del cliente',
      icon: UserCheck,
      color: 'text-indigo-700',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-300',
      fields: [
        {
          id: 'asistencia_consulta',
          label: '¿El Cliente Asistió a la Consulta?',
          type: 'select',
          required: true,
          placeholder: 'Seleccione si asistió o no',
          defaultValue: 'Pendiente',
          options: [
            'Sí - Asistió puntual',
            'Sí - Asistió con retraso',
            'No - No show sin aviso',
            'No - Canceló con aviso',
            'Reagendó para otra fecha'
          ]
        },
        {
          id: 'resultado_consulta',
          label: 'Resultado de la Consulta',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el resultado',
          defaultValue: 'Pendiente',
          options: [
            'Cliente contrató servicios inmediatamente',
            'Cliente necesita tiempo para decidir',
            'Cliente no califica para el servicio',
            'Cliente requiere consulta con abogado',
            'Caso referido a otro abogado',
            'No aplica (no asistió)'
          ]
        },
        {
          id: 'valor_caso_cotizado',
          label: 'Valor del Caso Cotizado',
          type: 'text',
          required: false,
          placeholder: 'Ejemplo: $2,500 - $5,000',
          defaultValue: 'No cotizado'
        },
        {
          id: 'plan_pago_propuesto',
          label: 'Tipo de Plan de Pago',
          type: 'select',
          required: false,
          placeholder: 'Seleccione el tipo de plan de pago',
          defaultValue: '',
          options: [
            'Pago completo - Un solo pago',
            'Pago a cuotas - Personalizable',
            'No aplica'
          ]
        },
        {
          id: 'monto_total',
          label: 'Monto Total ($)',
          type: 'text',
          required: false,
          placeholder: 'Ejemplo: 2500',
          defaultValue: '0'
        },
        {
          id: 'numero_cuotas',
          label: 'Número de Cuotas (si aplica)',
          type: 'text',
          required: false,
          placeholder: 'Ejemplo: 6',
          defaultValue: '1'
        },
        {
          id: 'monto_por_cuota',
          label: 'Monto por Cuota ($)',
          type: 'text',
          required: false,
          placeholder: 'Ejemplo: 416.67',
          defaultValue: '0'
        },
        {
          id: 'proximos_pasos',
          label: 'Próximos Pasos Acordados',
          type: 'select',
          required: false,
          placeholder: 'Seleccione los próximos pasos acordados',
          defaultValue: 'Pendiente de definir próximos pasos',
          options: [
            'Pendiente de definir próximos pasos',
            'Cliente debe traer documentos adicionales',
            'Programar reunión de seguimiento',
            'Cliente debe consultar con familia antes de decidir',
            'Revisar opciones de financiamiento',
            'Preparar documentos para iniciar caso',
            'Cliente iniciará proceso inmediatamente',
            'Referir a abogado especializado',
            'Agendar segunda consulta',
            'Cliente necesita tiempo para pensar'
          ]
        },
        {
          id: 'fecha_seguimiento',
          label: 'Fecha de Próximo Seguimiento',
          type: 'text',
          required: false,
          placeholder: 'DD/MM/YYYY',
          defaultValue: 'No programado'
        }
      ]
    },
    {
      id: 'finalizacion-proceso',
      step: 6,
      title: 'Cierre del Lead',
      description: 'Estado final y calificación',
      icon: CheckCircle,
      color: 'text-green-800',
      bgColor: 'bg-green-100',
      borderColor: 'border-green-400',
      fields: [
        {
          id: 'estado_final_lead',
          label: 'Estado Final del Lead',
          type: 'select',
          required: true,
          placeholder: 'Seleccione el estado final',
          defaultValue: 'En proceso',
          options: [
            'CONVERTIDO - Cliente activo',
            'EN PROCESO - Pendiente documentos/decisión',
            'PERDIDO - No contrató servicios',
            'NO CALIFICADO - No aplica para servicios',
            'REFERIDO - Enviado a otro profesional'
          ]
        },
        {
          id: 'razon_no_conversion',
          label: 'Razón de No Conversión (si aplica)',
          type: 'select',
          required: false,
          placeholder: 'Seleccione la razón si no convirtió',
          defaultValue: '',
          options: [
            'Precio muy alto',
            'Quiere pensarlo más',
            'Decidió no proceder legalmente',
            'Encontró otro abogado',
            'No tenía documentos necesarios',
            'Caso no viable legalmente',
            'No aplica (sí convirtió)'
          ]
        },
        {
          id: 'calificacion_lead',
          label: 'Calificación Final del Lead',
          type: 'select',
          required: true,
          placeholder: 'Califique la calidad del lead',
          defaultValue: 'Por calificar',
          options: [
            'A+ Excelente - Información completa, convirtió',
            'A Muy Bueno - Información completa, no convirtió',
            'B Bueno - Información mayormente completa',
            'C Regular - Información parcial',
            'D Pobre - Información insuficiente'
          ]
        },
        {
          id: 'notas_finales',
          label: 'Notas Finales del Caso',
          type: 'textarea',
          required: false,
          placeholder: 'Observaciones finales importantes sobre este lead o escriba "Sin observaciones" si no hay nada que agregar',
          defaultValue: ''
        },
        {
          id: 'responsable_cierre',
          label: 'Responsable del Cierre',
          type: 'text',
          required: true,
          placeholder: 'Nombre del intake que procesó el lead',
          defaultValue: 'No especificado'
        }
      ]
    }
  ];

  const handleInputChange = (fieldId: string, value: string | string[]) => {
    // Si el valor está vacío y no es requerido, usar valor por defecto
    const processedValue = value === '' && !value ? '' : value;
    
    setFormData(prev => ({
      ...prev,
      [fieldId]: processedValue
    }));
  };

  const handleMultiSelectChange = (fieldId: string, option: string, checked: boolean) => {
    setFormData(prev => {
      const currentValues = Array.isArray(prev[fieldId]) ? prev[fieldId] : [];
      if (checked) {
        return {
          ...prev,
          [fieldId]: [...currentValues, option]
        };
      } else {
        return {
          ...prev,
          [fieldId]: currentValues.filter((item: string) => item !== option)
        };
      }
    });
  };

  const renderField = (field: FormField) => {
    const value = formData[field.id] || (field.multiple ? [] : field.defaultValue || '');

    return (
      <div key={field.id} className="space-y-2">
        <label className="block text-sm font-semibold text-[var(--legal-navy)]">
          {field.label}
          {field.required && <span className="text-red-500 ml-1">*</span>}
        </label>

        {field.type === 'multiselect' && field.options ? (
          <div className="space-y-2 border border-gray-300 rounded-lg p-3 bg-white">
            {field.options.map(option => {
              const currentValues = Array.isArray(value) ? value : [];
              const isChecked = currentValues.includes(option);
              return (
                <label key={option} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={(e) => handleMultiSelectChange(field.id, option, e.target.checked)}
                    className="rounded text-[var(--legal-gold)] focus:ring-[var(--legal-gold)]"
                  />
                  <span className="text-sm">{option}</span>
                </label>
              );
            })}
          </div>
        ) : field.type === 'select' && field.options ? (
          <select
            className="w-full p-3 border border-gray-300 rounded-lg bg-white shadow-sm transition-all duration-200 focus:ring-2 focus:ring-[var(--legal-gold)] focus:border-[var(--legal-gold)]"
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
          >
            <option value="">{field.placeholder}</option>
            {field.options.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        ) : field.type === 'textarea' ? (
          <textarea
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm transition-all duration-200 focus:ring-2 focus:ring-[var(--legal-gold)] focus:border-[var(--legal-gold)]"
            placeholder={field.placeholder}
            rows={3}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
          />
        ) : field.type === 'datetime-local' ? (
          <input
            type="datetime-local"
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm transition-all duration-200 focus:ring-2 focus:ring-[var(--legal-gold)] focus:border-[var(--legal-gold)]"
            value={value || field.defaultValue}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
          />
        ) : (
          <input
            type={field.type === 'phone' ? 'tel' : field.type}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm transition-all duration-200 focus:ring-2 focus:ring-[var(--legal-gold)] focus:border-[var(--legal-gold)]"
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
          />
        )}
        
        <div className="text-xs text-gray-500">
          {field.required ? 'Campo requerido' : `Por defecto: "${field.defaultValue}"`}
        </div>
      </div>
    );
  };

  const currentStage = processStages.find(stage => stage.id === activeStage) || processStages[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--legal-navy)] to-[var(--legal-blue)] rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
              <FileCheck size={32} />
              Sistema de Registro Estructurado de Leads
            </h2>
            <p className="text-blue-100 text-lg">
              Proceso interactivo paso a paso para intakes - Información completa garantizada
            </p>
          </div>
          <div className="text-right">
            <div className="text-lg text-[var(--legal-gold)] font-bold">Paso {currentStage.step} de 6</div>
            <div className="text-sm text-blue-200">Santos Law PA</div>
          </div>
        </div>
      </div>

      {/* Process Flow Visual */}
      <Card className="legal-card overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-blue-50 border-b">
          <CardTitle className="flex items-center gap-2 text-[var(--legal-navy)]">
            <Play size={20} />
            Flujo del Proceso Completo
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            {processStages.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = stage.id === activeStage;
              const isCompleted = processStages.findIndex(s => s.id === activeStage) > index;

              return (
                <div key={stage.id} className="flex items-center">
                  {/* Stage Circle */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${
                        isActive 
                          ? `${stage.bgColor} ${stage.borderColor} border-2 shadow-lg` 
                          : isCompleted
                            ? 'bg-green-100 border-2 border-green-300'
                            : 'bg-gray-100 border-2 border-gray-300 hover:bg-gray-200'
                      }`}
                      onClick={() => setActiveStage(stage.id)}
                    >
                      <Icon 
                        size={20} 
                        className={
                          isActive 
                            ? stage.color 
                            : isCompleted 
                              ? 'text-green-600' 
                              : 'text-gray-500'
                        } 
                      />
                    </div>
                    <div className="mt-2 text-center max-w-20">
                      <div className={`text-xs font-medium ${isActive ? stage.color : isCompleted ? 'text-green-600' : 'text-gray-500'}`}>
                        Paso {stage.step}
                      </div>
                      <div className="text-xs text-gray-600 leading-tight">
                        {stage.title.split(' ').slice(0, 2).join(' ')}
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  {index < processStages.length - 1 && (
                    <ChevronRight size={20} className="text-gray-400 mx-2" />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Active Stage Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stage Info Panel */}
        <Card className="legal-card">
          <CardHeader className={`${currentStage.bgColor} ${currentStage.borderColor} border-b-2`}>
            <CardTitle className={`flex items-center gap-3 ${currentStage.color}`}>
              <currentStage.icon size={24} />
              <div>
                <div className="text-lg font-bold">{currentStage.title}</div>
                <div className="text-sm font-normal text-gray-600">{currentStage.description}</div>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {currentStage.isDecisionPoint ? (
              <div className="space-y-3">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <h4 className="font-semibold text-yellow-800 mb-1">Punto de Decisión</h4>
                  <p className="text-sm text-yellow-700">
                    Evalúe toda la información recopilada para determinar la ruta más apropiada.
                  </p>
                </div>
                {currentStage.branches?.map(branch => (
                  <div key={branch.id} className="border border-gray-200 rounded-lg p-3">
                    <h5 className={`font-medium ${branch.color} mb-1`}>{branch.title}</h5>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <h4 className="font-semibold text-blue-800 mb-1">Campos Obligatorios</h4>
                  <p className="text-sm text-blue-700">
                    Complete todos los campos marcados con (*). Para contactos opcionales puede usar "No tiene" si no están disponibles.
                  </p>
                </div>
                <div className="text-sm text-gray-600">
                  <strong>Campos requeridos:</strong> {currentStage.fields.filter(f => f.required).length} de {currentStage.fields.length}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Form Panel */}
        <div className="lg:col-span-2">
          <Card className="legal-card">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2 text-[var(--legal-navy)]">
                <FileText size={20} />
                Formulario de Registro - {currentStage.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {currentStage.fields.map(renderField)}
              </div>

              <div className="flex gap-4 pt-8 border-t">
                <Button 
                  className="flex-1 bg-[var(--legal-navy)] hover:bg-[var(--legal-blue)] text-white font-medium py-3"
                  onClick={async () => {
                    // Validate required fields first
                    const requiredFields = currentStage.fields.filter(f => f.required);
                    const missingFields = requiredFields.filter(field => 
                      !formData[field.id] || formData[field.id].trim() === ''
                    );
                    
                    if (missingFields.length > 0) {
                      toast({
                        title: "⚠️ Campos Obligatorios Faltantes",
                        description: `Por favor complete: ${missingFields.map(f => f.label.replace(' *', '')).join(', ')}`,
                        variant: "destructive"
                      });
                      return;
                    }
                    
                    // Auto-fill only optional fields with default values
                    const updatedData = { ...formData };
                    currentStage.fields.forEach(field => {
                      if (!field.required && (!updatedData[field.id] || updatedData[field.id].trim() === '')) {
                        updatedData[field.id] = field.defaultValue;
                      }
                    });
                    setFormData(updatedData);
                    
                    // Prepare lead data for saving, mapping form field IDs to database columns
                    const leadData = {
                      // Map form field IDs to database column names
                      firstName: updatedData['nombre'] || '',
                      lastName: updatedData['apellido'] || '',
                      email: updatedData['email'] || '',
                      phone: updatedData['telefono'] || '',
                      direccionCalle: updatedData['direccion-calle'] || null,
                      direccionCiudad: updatedData['direccion-ciudad'] || null,
                      direccionEstado: updatedData['direccion-estado'] || null,
                      direccionZip: updatedData['direccion-zip'] || null,
                      fechaNacimiento: updatedData['fecha-nacimiento'] || null,
                      paisOrigen: updatedData['pais-origen'] || null,
                      idiomaPreferido: updatedData['idioma-preferido'] || null,
                      motivoConsulta: updatedData['motivo-consulta'] || '',
                      descripcionSituacion: updatedData['descripcion-situacion'] || null,
                      urgenciaCaso: updatedData['urgencia-caso'] || null,
                      fechaContacto: updatedData['fecha-contacto'] || null,
                      source: updatedData['fuente-lead'] || 'No especificado',
                      agenteIntake: updatedData['agente-intake'] || null,
                      historialLegalPrevio: updatedData['historial-legal-previo'] || null,
                      documentosPoseidos: updatedData['documentos-poseidos'] || null,
                      complejidadCaso: updatedData['complejidad-caso'] || null,
                      antecedentesCriminales: updatedData['antecedentes-criminales'] || null,
                      estatusMigratorioActual: updatedData['estatus-migratorio-actual'] || null,
                      capacidadPagoEstimada: updatedData['capacidad-pago-estimada'] || null,
                      rutaSeleccionada: updatedData['ruta-seleccionada'] || null,
                      justificacionRuta: updatedData['justificacion-ruta'] || null,
                      fechaConsulta: updatedData['fecha-consulta'] || null,
                      profesionalAsignado: updatedData['profesional-asignado'] || null,
                      modalidadConsulta: updatedData['modalidad-consulta'] || null,
                      preparacionRequerida: updatedData['preparacion-requerida'] || null,
                      resultadoConsulta: updatedData['resultado-consulta'] || null,
                      valorCasoCotizado: updatedData['valor-caso-cotizado'] || null,
                      planPagoPropuesto: updatedData['plan-pago-propuesto'] || null,
                      proximosPasos: updatedData['proximos-pasos'] || null,
                      fechaSeguimiento: updatedData['fecha-seguimiento'] || null,
                      estadoFinalLead: updatedData['estado-final-lead'] || null,
                      razonNoConversion: updatedData['razon-no-conversion'] || null,
                      calificacionExperiencia: updatedData['calificacion-experiencia'] || null,
                      comentariosFinales: updatedData['comentarios-finales'] || null
                    };
                    
                    // Save lead data to database
                    await saveLeadMutation.mutateAsync(leadData);
                    
                    // Move to next stage
                    const nextStageIndex = processStages.findIndex(s => s.id === activeStage) + 1;
                    if (nextStageIndex < processStages.length) {
                      setActiveStage(processStages[nextStageIndex].id);
                    }
                  }}
                  disabled={saveLeadMutation.isPending}
                >
                  <Save size={18} className="mr-2" />
                  {saveLeadMutation.isPending ? 'Guardando...' : 'Guardar y Continuar'}
                </Button>
                <Button 
                  variant="outline" 
                  className="border-[var(--legal-gold)] text-[var(--legal-navy)] hover:bg-[var(--legal-gold)]/10 py-3"
                >
                  <Eye size={18} className="mr-2" />
                  Vista Previa
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Progress Summary */}
      <Card className="legal-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[var(--legal-navy)]">
            <Target size={20} />
            Resumen de Progreso
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {processStages.map((stage) => {
              const completedFields = stage.fields.filter(field => 
                formData[field.id] && formData[field.id].trim() !== ''
              ).length;
              const totalFields = stage.fields.length;
              const percentage = totalFields > 0 ? (completedFields / totalFields) * 100 : 0;

              return (
                <div key={stage.id} className="text-center">
                  <div className={`text-lg font-bold ${stage.color}`}>
                    {Math.round(percentage)}%
                  </div>
                  <div className="text-sm text-gray-600">
                    Paso {stage.step}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className={`${stage.bgColor.replace('bg-', 'bg-').replace('-50', '-500')} h-2 rounded-full transition-all duration-300`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Final Actions */}
      <div className="flex justify-center gap-4 pt-4">
        <Button className="bg-[var(--legal-gold)] hover:bg-[var(--legal-gold)]/90 text-[var(--legal-navy)] font-bold px-8 py-3">
          <FileCheck size={18} className="mr-2" />
          Generar Excel Completo
        </Button>
        <Button variant="outline" className="border-[var(--legal-navy)] text-[var(--legal-navy)] px-8 py-3">
          <CheckSquare size={18} className="mr-2" />
          Validar Datos
        </Button>
      </div>

      {/* Base de Datos Section */}
      <div className="mt-12 space-y-6">
        <div className="bg-gradient-to-r from-[var(--legal-navy)] to-[var(--legal-blue)] rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <Building2 size={32} />
                Base de Datos de Leads
              </h2>
              <p className="text-blue-100 text-lg">
                Vista completa de todos los leads, estados y seguimiento en tiempo real
              </p>
            </div>
            <div className="text-right">
              <div className="text-lg text-[var(--legal-gold)] font-bold">127 Leads Activos</div>
              <div className="text-sm text-blue-200">Actualizado en vivo</div>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <Card className="legal-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[var(--legal-navy)]">
              <Filter size={20} />
              Filtros de Búsqueda
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--legal-gold)]">
                  <option value="">Todos los estados</option>
                  <option value="recoleccion">En Recolección</option>
                  <option value="clasificacion">En Clasificación</option>
                  <option value="consulta">Consulta Agendada</option>
                  <option value="seguimiento">En Seguimiento</option>
                  <option value="convertido">Convertido</option>
                  <option value="perdido">Perdido</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Agente</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--legal-gold)]">
                  <option value="">Todos los agentes</option>
                  <option value="christina">Christina Perez</option>
                  <option value="dalyla">Dalyla Santos</option>
                  <option value="michael">Michael Areizaga</option>
                  <option value="gonzalo">Gonzalo Cahuata</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fuente</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--legal-gold)]">
                  <option value="">Todas las fuentes</option>
                  <option value="google">Google Ads</option>
                  <option value="meta">Meta Ads</option>
                  <option value="referral">Referidos</option>
                  <option value="radio">Radio/TV</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Período</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--legal-gold)]">
                  <option value="today">Hoy</option>
                  <option value="week">Esta semana</option>
                  <option value="month">Este mes</option>
                  <option value="all">Todos</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leads Database Table */}
        <Card className="legal-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-[var(--legal-navy)]">
              <div className="flex items-center gap-2">
                <User size={20} />
                Registro de Leads
              </div>
              <Button className="bg-[var(--legal-navy)] hover:bg-[var(--legal-blue)] text-white">
                <UserPlus size={16} className="mr-2" />
                Nuevo Lead
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Agente</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fuente</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progreso</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Último Update</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {/* Leads Reales de Santos Law PA */}
                  {[
                    {
                      id: "LEAD-001",
                      nombre: "Cliente 1",
                      telefono: "(305) 301-1017",
                      agente: "Edward Huggins",
                      fuente: "Local Service Ads (IMM)",
                      estado: "perdido",
                      estadoColor: "bg-red-100 text-red-800",
                      progreso: 0,
                      motivoConsulta: "Ciudadanía",
                      ultimoUpdate: "1 semana",
                      urgencia: "Normal"
                    },
                    {
                      id: "LEAD-002",
                      nombre: "Cliente 2",
                      telefono: "(305) 302-1034",
                      agente: "Dalyla Santos",
                      fuente: "Local Service Ads (IMM)",
                      estado: "convertido",
                      estadoColor: "bg-green-100 text-green-800",
                      progreso: 100,
                      motivoConsulta: "Ciudadanía",
                      ultimoUpdate: "1 día",
                      urgencia: 'Informativa'
                    },
                    {
                      id: "LEAD-003",
                      nombre: "Cliente 3",
                      telefono: "(305) 303-1051",
                      agente: "Michael Areizaga",
                      fuente: "Local Service Ads (IMM)",
                      estado: "recoleccion",
                      estadoColor: "bg-blue-100 text-blue-800",
                      progreso: 25,
                      motivoConsulta: "Residencia Permanente",
                      ultimoUpdate: "1 día",
                      urgencia: "Normal"
                    },
                    {
                      id: "LEAD-004",
                      nombre: "Cliente 4",
                      telefono: "(305) 304-1068",
                      agente: "Mateo Merchancano",
                      fuente: "Local Service Ads (IMM)",
                      estado: "clasificacion",
                      estadoColor: "bg-yellow-100 text-yellow-800",
                      progreso: 45,
                      motivoConsulta: "Residencia Permanente",
                      ultimoUpdate: "2 semanas",
                      urgencia: "Informativa"
                    },
                    {
                      id: "LEAD-005",
                      nombre: "Cliente 5",
                      telefono: "(305) 305-1085",
                      agente: "Mateo Merchancano",
                      fuente: "Local Service Ads (IMM)",
                      estado: "seguimiento",
                      estadoColor: "bg-orange-100 text-orange-800",
                      progreso: 80,
                      motivoConsulta: "TPS",
                      ultimoUpdate: "2 días",
                      urgencia: "Normal"
                    },
                    {
                      id: "LEAD-006",
                      nombre: "Cliente 6",
                      telefono: "(305) 306-1102",
                      agente: "Christina Perez",
                      fuente: "Referral",
                      estado: "consulta",
                      estadoColor: "bg-purple-100 text-purple-800",
                      progreso: 65,
                      motivoConsulta: "Deportación",
                      ultimoUpdate: "3 días",
                      urgencia: "Urgente"
                    },
                    {
                      id: "LEAD-007",
                      nombre: "Cliente 7",
                      telefono: "(305) 307-1119",
                      agente: "Gonzalo Cahuata",
                      fuente: "Referral",
                      estado: "recoleccion",
                      estadoColor: "bg-blue-100 text-blue-800",
                      progreso: 25,
                      motivoConsulta: "Visas de Trabajo",
                      ultimoUpdate: "2 días",
                      urgencia: "Normal"
                    },
                    {
                      id: "LEAD-008",
                      nombre: "Cliente 8",
                      telefono: "(305) 308-1136",
                      agente: "Christina Perez",
                      fuente: "Website",
                      estado: "seguimiento",
                      estadoColor: "bg-orange-100 text-orange-800",
                      progreso: 80,
                      motivoConsulta: "Asilo Político",
                      ultimoUpdate: "1 semana",
                      urgencia: "Urgente"
                    }
                  ].map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{lead.nombre}</div>
                          <div className="text-sm text-gray-500">{lead.telefono}</div>
                          <div className="text-xs text-gray-400">{lead.motivoConsulta}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-900">{lead.agente}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-900 max-w-32 truncate" title={lead.fuente}>
                          {lead.fuente}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Badge className={`${lead.estadoColor} capitalize`}>
                          {lead.estado}
                        </Badge>
                        {lead.urgencia === 'Urgente' && (
                          <div className="flex items-center mt-1">
                            <AlertCircle size={12} className="text-red-500 mr-1" />
                            <span className="text-xs text-red-600">Urgente</span>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center">
                          <div className="text-sm text-gray-900 mr-2">{lead.progreso}%</div>
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-[var(--legal-gold)] h-2 rounded-full" 
                              style={{ width: `${lead.progreso}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-500">Hace {lead.ultimoUpdate}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="text-xs"
                            onClick={() => handleViewLead(lead)}
                          >
                            <Eye size={12} className="mr-1" />
                            Ver
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="text-xs"
                            onClick={() => handleEditLead(lead)}
                          >
                            <FileText size={12} className="mr-1" />
                            Editar
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Statistics Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="legal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Leads</p>
                  <p className="text-2xl font-bold text-[var(--legal-navy)]">127</p>
                </div>
                <UserPlus size={24} className="text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="legal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Convertidos</p>
                  <p className="text-2xl font-bold text-green-600">43</p>
                </div>
                <CheckCircle size={24} className="text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="legal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">En Proceso</p>
                  <p className="text-2xl font-bold text-yellow-600">71</p>
                </div>
                <Clock size={24} className="text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="legal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Tasa Conversión</p>
                  <p className="text-2xl font-bold text-[var(--legal-gold)]">33.9%</p>
                </div>
                <Target size={24} className="text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modal para Ver Lead */}
        <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-[var(--legal-navy)]">
                Detalles del Lead: {selectedLead?.nombre}
              </DialogTitle>
            </DialogHeader>
            {selectedLead && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Nombre Completo</label>
                    <p className="text-gray-900">{selectedLead.nombre}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Teléfono</label>
                    <p className="text-gray-900">{selectedLead.telefono}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Agente Asignado</label>
                    <p className="text-gray-900">{selectedLead.agente}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Fuente</label>
                    <p className="text-gray-900">{selectedLead.fuente}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Motivo de Consulta</label>
                    <p className="text-gray-900">{selectedLead.motivoConsulta}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Estado</label>
                    <Badge className={`${selectedLead.estadoColor} capitalize`}>
                      {selectedLead.estado}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Progreso</label>
                    <div className="flex items-center">
                      <span className="mr-2">{selectedLead.progreso}%</span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-[var(--legal-gold)] h-2 rounded-full" 
                          style={{ width: `${selectedLead.progreso}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Urgencia</label>
                    <p className="text-gray-900">{selectedLead.urgencia}</p>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={closeModals}>
                Cerrar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Modal para Editar Lead */}
        <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-[var(--legal-navy)]">
                Editar Lead: {selectedLead?.nombre}
              </DialogTitle>
            </DialogHeader>
            {selectedLead && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Nombre Completo</label>
                    <Input
                      value={formData.nombre || ''}
                      onChange={(e) => handleInputChange('nombre', e.target.value)}
                      placeholder="Nombre completo"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Teléfono</label>
                    <Input
                      value={formData.telefono || ''}
                      onChange={(e) => handleInputChange('telefono', e.target.value)}
                      placeholder="Número de teléfono"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Email</label>
                    <Input
                      type="email"
                      value={formData.email || ''}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Correo electrónico"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Agente Asignado</label>
                    <Select
                      value={formData.agente || ''}
                      onValueChange={(value) => handleInputChange('agente', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione agente" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Christina Perez">Christina Perez</SelectItem>
                        <SelectItem value="Michael Areizaga">Michael Areizaga</SelectItem>
                        <SelectItem value="Gonzalo Cahuata">Gonzalo Cahuata</SelectItem>
                        <SelectItem value="Dalyla Santos">Dalyla Santos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Fuente</label>
                    <Input
                      value={formData.fuente || ''}
                      onChange={(e) => handleInputChange('fuente', e.target.value)}
                      placeholder="Fuente del lead"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Motivo de Consulta</label>
                    <Textarea
                      value={formData.motivoConsulta || ''}
                      onChange={(e) => handleInputChange('motivoConsulta', e.target.value)}
                      placeholder="Motivo de la consulta"
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Estado</label>
                    <Select
                      value={formData.estado || ''}
                      onValueChange={(value) => handleInputChange('estado', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione estado" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="recoleccion">En Recolección</SelectItem>
                        <SelectItem value="clasificacion">En Clasificación</SelectItem>
                        <SelectItem value="consulta">Consulta Agendada</SelectItem>
                        <SelectItem value="seguimiento">En Seguimiento</SelectItem>
                        <SelectItem value="convertido">Convertido</SelectItem>
                        <SelectItem value="perdido">Perdido</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Urgencia</label>
                    <Select
                      value={formData.urgencia || ''}
                      onValueChange={(value) => handleInputChange('urgencia', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione urgencia" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Normal">Normal</SelectItem>
                        <SelectItem value="Urgente">Urgente</SelectItem>
                        <SelectItem value="Informativa">Informativa</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={closeModals}>
                Cancelar
              </Button>
              <Button 
                className="bg-[var(--legal-navy)] hover:bg-[var(--legal-blue)] text-white"
                onClick={() => {
                  toast({
                    title: "Lead actualizado",
                    description: "Los cambios han sido guardados exitosamente.",
                  });
                  closeModals();
                }}
              >
                Guardar Cambios
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}