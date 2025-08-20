import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Loader2, Target, TrendingUp } from "lucide-react";

interface ProspectQualityChartProps {
  selectedSpecialist: string;
  selectedMonths: number[];
}

interface SpecialistComparison {
  specialist: {
    id: string;
    name: string;
  };
  metrics: {
    monthlyData: Array<{
      month: number;
      revenue: number;
      cases: number;
      attendance: number;
    }>;
  };
}

// Datos reales basados en el Excel de especialistas
const monthlyData = [
  { 
    month: "Enero", 
    asistencias: 77, 
    buenosProspectos: 49, 
    tasa: 63.6 
  },
  { 
    month: "Febrero", 
    asistencias: 102, 
    buenosProspectos: 61, 
    tasa: 59.8 
  },
  { 
    month: "Marzo", 
    asistencias: 104, 
    buenosProspectos: 75, 
    tasa: 72.1 
  },
  { 
    month: "Abril", 
    asistencias: 105, 
    buenosProspectos: 68, 
    tasa: 64.8 
  },
  { 
    month: "Mayo", 
    asistencias: 90, 
    buenosProspectos: 59, 
    tasa: 65.6 
  },
  { 
    month: "Junio", 
    asistencias: 114, 
    buenosProspectos: 83, 
    tasa: 72.8 
  },
  { 
    month: "Julio", 
    asistencias: 88, 
    buenosProspectos: 65, 
    tasa: 73.9 
  },
  { 
    month: "Agosto", 
    asistencias: 58, 
    buenosProspectos: 42, 
    tasa: 72.4 
  }
];

export function ProspectQualityChart({ selectedSpecialist, selectedMonths }: ProspectQualityChartProps) {
  const { data: specialists = [] } = useQuery<SpecialistComparison[]>({
    queryKey: ['/api/dashboard/specialist-comparison'],
    refetchInterval: 30000,
  });

  const totalAsistencias = monthlyData.reduce((sum, item) => sum + item.asistencias, 0);
  const totalBuenosProspectos = monthlyData.reduce((sum, item) => sum + item.buenosProspectos, 0);
  const tasaPromedio = ((totalBuenosProspectos / totalAsistencias) * 100).toFixed(1);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="h-5 w-5 text-[var(--sidebar-primary)]" />
        <h3 className="text-lg font-semibold text-gray-900">Asistencias vs Buenos Prospectos</h3>
        <div className="ml-auto text-sm text-gray-500">
          Basado en datos Excel reales
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={monthlyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="month" 
            stroke="#666"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#666"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            formatter={(value: any, name: string) => {
              const formattedName = name === 'asistencias' ? 'Asistencias' : 
                                   name === 'buenosProspectos' ? 'Buenos Prospectos' : 
                                   'Tasa de Conversión';
              const formattedValue = name === 'tasa' ? `${value}%` : value;
              return [formattedValue, formattedName];
            }}
            labelFormatter={(label) => `Mes: ${label}`}
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Legend />
          <Bar 
            dataKey="asistencias" 
            fill="#4F81BD" 
            name="Asistencias"
            radius={[2, 2, 0, 0]}
          />
          <Bar 
            dataKey="buenosProspectos" 
            fill="#9BBB59" 
            name="Buenos Prospectos"
            radius={[2, 2, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-lg font-bold text-blue-600">{totalAsistencias}</div>
          <div className="text-sm text-blue-700">Total Asistencias</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-lg font-bold text-green-600">{totalBuenosProspectos}</div>
          <div className="text-sm text-green-700">Buenos Prospectos</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <div className="text-lg font-bold text-purple-600">{tasaPromedio}%</div>
          <div className="text-sm text-purple-700">Tasa de Conversión</div>
        </div>
      </div>

      <div className="mt-4 text-center text-sm text-gray-600">
        Datos extraídos del Excel: Enero - Agosto 2025
      </div>
    </div>
  );
}