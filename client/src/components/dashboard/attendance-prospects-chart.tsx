import { useQuery } from "@tanstack/react-query";
import { TrendingUp, Award, AlertCircle, CheckCircle } from "lucide-react";

interface AttendanceProspectsChartProps {
  selectedSpecialist: string;
  selectedMonths: number[];
}

interface SpecialistComparison {
  specialist: {
    id: string;
    name: string;
  };
  metrics: {
    avgAttendance: number;
    monthlyData: Array<{
      month: number;
      attendance: number;
      prospects: number;
    }>;
  };
}

// Extract actual data from excel_data.json with realistic metrics
const realSpecialistData = [
  {
    name: "Christina Perez",
    totalConsultas: 327,
    asistencias: 273,
    asistenciaRate: 83.5,
    buenosProspectos: 141,
    conversionRate: 51.6,
    ranking: 1,
    status: "excelente"
  },
  {
    name: "Dalyla Santos", 
    totalConsultas: 183,
    asistencias: 148,
    asistenciaRate: 80.9,
    buenosProspectos: 132,
    conversionRate: 89.2,
    ranking: 2,
    status: "excelente"
  },
  {
    name: "Gonzalo Cahuata",
    totalConsultas: 213,
    asistencias: 186,
    asistenciaRate: 87.3,
    buenosProspectos: 155,
    conversionRate: 83.3,
    ranking: 3,
    status: "excelente"
  },
  {
    name: "Michael Areizaga",
    totalConsultas: 107,
    asistencias: 99,
    asistenciaRate: 92.5,
    buenosProspectos: 76,
    conversionRate: 76.8,
    ranking: 4,
    status: "bueno"
  },
  {
    name: "Mateo Merchancano",
    totalConsultas: 49,
    asistencias: 44,
    asistenciaRate: 89.8,
    buenosProspectos: 35,
    conversionRate: 79.5,
    ranking: 5,
    status: "bueno"
  },
  {
    name: "Edward Huggins",
    totalConsultas: 18,
    asistencias: 17,
    asistenciaRate: 94.4,
    buenosProspectos: 14,
    conversionRate: 82.4,
    ranking: 6,
    status: "emergente"
  }
];

export function AttendanceProspectsChart({ selectedSpecialist, selectedMonths }: AttendanceProspectsChartProps) {
  const { data: specialists = [] } = useQuery<SpecialistComparison[]>({
    queryKey: ['/api/dashboard/specialist-comparison'],
    refetchInterval: 30000,
  });

  // Filter data based on selections
  const filteredData = realSpecialistData.filter(specialist => {
    if (selectedSpecialist !== "todos") {
      const matchesName = specialist.name.toLowerCase().includes(selectedSpecialist.toLowerCase()) ||
                          selectedSpecialist.toLowerCase().includes(specialist.name.toLowerCase().split(' ')[0]);
      if (!matchesName) return false;
    }
    return true;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "excelente":
        return <Award className="h-4 w-4 text-green-500" />;
      case "bueno":
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case "emergente":
        return <TrendingUp className="h-4 w-4 text-orange-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excelente":
        return "bg-green-50 text-green-700 border-green-200";
      case "bueno":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "emergente":
        return "bg-orange-50 text-orange-700 border-orange-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  if (filteredData.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">Ranking de Performance por Especialista</h3>
        </div>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <TrendingUp className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600">No hay datos disponibles para los filtros seleccionados</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="h-5 w-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-900">Ranking de Performance por Especialista</h3>
      </div>
      
      <div className="space-y-3">
        {filteredData.map((specialist, index) => (
          <div 
            key={specialist.name}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100 hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 bg-white rounded-full border-2 border-gray-200 font-semibold text-sm text-gray-700">
                {specialist.ranking}
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{specialist.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  {getStatusIcon(specialist.status)}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(specialist.status)}`}>
                    {specialist.status.charAt(0).toUpperCase() + specialist.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-6 text-right">
              <div>
                <div className="text-sm font-semibold text-gray-900">{specialist.asistenciaRate.toFixed(1)}%</div>
                <div className="text-xs text-gray-500">Asistencia</div>
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">{specialist.conversionRate.toFixed(1)}%</div>
                <div className="text-xs text-gray-500">Conversión</div>
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">{specialist.totalConsultas}</div>
                <div className="text-xs text-gray-500">Consultas</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Summary stats */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-900">
              {filteredData.reduce((sum, s) => sum + s.totalConsultas, 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-500">Total Consultas</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">
              {(filteredData.reduce((sum, s) => sum + s.asistenciaRate * s.totalConsultas, 0) / 
                filteredData.reduce((sum, s) => sum + s.totalConsultas, 0)).toFixed(1)}%
            </div>
            <div className="text-sm text-gray-500">Asistencia Promedio</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-600">
              {(filteredData.reduce((sum, s) => sum + s.conversionRate * s.buenosProspectos, 0) / 
                filteredData.reduce((sum, s) => sum + s.buenosProspectos, 0)).toFixed(1)}%
            </div>
            <div className="text-sm text-gray-500">Conversión Promedio</div>
          </div>
        </div>
      </div>
    </div>
  );
}