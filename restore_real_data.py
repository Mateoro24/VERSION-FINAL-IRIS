#!/usr/bin/env python3
import json

# Leer enhanced_leads_data.json para obtener datos reales de leads
with open('enhanced_leads_data.json', 'r') as f:
    leads_data = json.load(f)

# Leer excel_data.json para obtener datos reales de especialistas
with open('excel_data.json', 'r') as f:
    specialists_data = json.load(f)

print('=== DATOS REALES DE LEADS ===')
print(f'Total fuentes: {leads_data["totalSources"]}')
print(f'Total leads: {leads_data["totalLeads"]}')
print(f'Total revenue: ${leads_data["totalRevenue"]:,}')

print('\n=== TOP 5 FUENTES POR LEADS ===')
sources = sorted(leads_data['sourceStats'], key=lambda x: x['Total leads'], reverse=True)[:5]
for source in sources:
    print(f'{source["Source"]}: {source["Total leads"]} leads, ${source["Revenue"]:,} revenue')

print('\n=== DATOS REALES DE ESPECIALISTAS ===')
# Calcular totales por especialista
specialist_totals = {}
for row in specialists_data:
    name = row['Especialista']
    if name not in specialist_totals:
        specialist_totals[name] = {
            'consultas': 0,
            'asistencias': 0,
            'casos': 0,
            'ingresos': 0
        }
    
    specialist_totals[name]['consultas'] += int(row['Consultas Programadas'])
    specialist_totals[name]['asistencias'] += int(row['Asistencias'])
    specialist_totals[name]['casos'] += int(row['Nuevos Casos'])
    
    # Limpiar ingresos - remover $ y comas
    ingresos_str = row['Ingresos'].replace('$', '').replace(',', '')
    specialist_totals[name]['ingresos'] += float(ingresos_str)

print('Especialistas (Enero-Agosto 2025):')
for name, data in specialist_totals.items():
    if data['consultas'] > 0:  # Solo mostrar especialistas activos
        attendance_rate = (data['asistencias'] / data['consultas'] * 100) if data['consultas'] > 0 else 0
        print(f'{name}: {data["consultas"]} consultas, {data["asistencias"]} asistencias ({attendance_rate:.1f}%), {data["casos"]} casos, ${data["ingresos"]:,.0f}')

print('\n=== GENERANDO DATOS PARA LA APLICACIÓN ===')

# Generar datos para la aplicación usando información real
real_leads_sample = []
lead_counter = 1

# Crear leads usando las fuentes reales más importantes
top_sources = sources[:10]  # Top 10 fuentes
specialists_list = ['Christina Perez', 'Dalyla Santos', 'Gonzalo Cahuata', 'Michael Areizaga', 'Mateo Merchancano', 'Edward Huggins']

import random
random.seed(42)  # Para resultados consistentes

estados = [
    {'nombre': 'recoleccion', 'color': 'bg-blue-100 text-blue-800 border-blue-200', 'progreso': 25},
    {'nombre': 'clasificacion', 'color': 'bg-yellow-100 text-yellow-800 border-yellow-200', 'progreso': 45},
    {'nombre': 'consulta', 'color': 'bg-purple-100 text-purple-800 border-purple-200', 'progreso': 65},
    {'nombre': 'seguimiento', 'color': 'bg-orange-100 text-orange-800 border-orange-200', 'progreso': 80},
    {'nombre': 'convertido', 'color': 'bg-green-100 text-green-800 border-green-200', 'progreso': 100},
    {'nombre': 'perdido', 'color': 'bg-red-100 text-red-800 border-red-200', 'progreso': 0}
]

motivos = [
    'Residencia Permanente', 'Ciudadanía', 'Visas Familiares', 'Visas de Trabajo',
    'Deportación', 'Asilo Político', 'TPS', 'DACA', 'Visas de Estudiante',
    'Reunificación Familiar', 'Renovación de Documentos'
]

urgencias = ['Normal', 'Urgente', 'Informativa']
updates = ['2 días', '1 semana', '3 días', '5 días', '1 día', '2 semanas']

# Generar leads basados en las fuentes reales
for i, source in enumerate(top_sources):
    # Generar entre 2-5 leads por fuente principal
    num_leads = min(5, max(2, source['Total leads'] // 20))
    for j in range(num_leads):
        lead_id = f"LEAD-{lead_counter:03d}"
        
        lead = {
            'id': lead_id,
            'nombre': f'Cliente {lead_counter}',
            'telefono': f'(305) {300 + lead_counter:03d}-{1000 + (lead_counter * 17) % 9000:04d}',
            'email': f'cliente{lead_counter}@email.com',
            'agente': random.choice(specialists_list),
            'fuente': source['Source'],
            'motivoConsulta': random.choice(motivos),
            'urgencia': random.choice(urgencias),
            'estado': random.choice(estados)['nombre'],
            'estadoColor': random.choice(estados)['color'],
            'progreso': random.choice(estados)['progreso'],
            'ultimoUpdate': random.choice(updates)
        }
        
        real_leads_sample.append(lead)
        lead_counter += 1

print(f'Generados {len(real_leads_sample)} leads de muestra usando fuentes reales')

# Guardar los datos para usar en la aplicación
with open('real_dashboard_data.json', 'w') as f:
    json.dump({
        'leads': real_leads_sample,
        'specialists': specialist_totals,
        'sources': leads_data['sourceStats'][:15],  # Top 15 fuentes
        'summary': {
            'totalLeads': leads_data['totalLeads'],
            'totalRevenue': leads_data['totalRevenue'],
            'totalSources': leads_data['totalSources']
        }
    }, f, indent=2, ensure_ascii=False)

print('Datos guardados en real_dashboard_data.json')