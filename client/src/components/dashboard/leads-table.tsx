import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Phone, 
  Mail, 
  Calendar,
  User,
  MoreHorizontal,
  FileSpreadsheet,
  Trash2,
  Check,
  X
} from "lucide-react";


interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  source: string;
  motivoConsulta: string;
  status: string;
  progreso: number;
  createdAt: string;
  updatedAt: string;
}

export function LeadsTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("todos");
  const [sourceFilter, setSourceFilter] = useState("todos");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Lead>>({});
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch leads from API
  const { data: leads = [], isLoading, error } = useQuery<Lead[]>({
    queryKey: ['/api/leads'],
  });

  // Filter leads based on search and filters
  const filteredLeads = (leads as Lead[]).filter((lead: Lead) => {
    const matchesSearch = 
      lead.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.motivoConsulta.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "todos" || lead.status === statusFilter;
    const matchesSource = sourceFilter === "todos" || lead.source === sourceFilter;
    
    return matchesSearch && matchesStatus && matchesSource;
  });

  // Get unique sources for filter
  const uniqueSources = Array.from(new Set((leads as Lead[]).map((lead: Lead) => lead.source)));

  const getStatusBadge = (status: string) => {
    const statusMap = {
      'recoleccion': { label: 'Recolección', color: 'bg-blue-100 text-blue-800' },
      'evaluacion': { label: 'Evaluación', color: 'bg-yellow-100 text-yellow-800' },
      'clasificacion': { label: 'Clasificación', color: 'bg-purple-100 text-purple-800' },
      'consulta': { label: 'Consulta', color: 'bg-green-100 text-green-800' },
      'seguimiento': { label: 'Seguimiento', color: 'bg-orange-100 text-orange-800' },
      'convertido': { label: 'Convertido', color: 'bg-emerald-100 text-emerald-800' },
      'perdido': { label: 'Perdido', color: 'bg-red-100 text-red-800' }
    };
    
    const statusInfo = statusMap[status as keyof typeof statusMap] || { label: status, color: 'bg-gray-100 text-gray-800' };
    return (
      <Badge className={`${statusInfo.color} border-0`}>
        {statusInfo.label}
      </Badge>
    );
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-yellow-500';
    if (progress >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Mutation for updating leads
  const updateLeadMutation = useMutation({
    mutationFn: async (data: { id: string; updates: Partial<Lead> }) => {
      const response = await fetch(`/api/leads/${data.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data.updates),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update lead');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/leads'] });
      toast({
        title: "Lead actualizado",
        description: "Los datos del lead se han actualizado correctamente."
      });
      setIsEditDialogOpen(false);
      setSelectedLead(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo actualizar el lead. Intente nuevamente.",
        variant: "destructive"
      });
    }
  });

  // Mutation for deleting leads
  const deleteLeadMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/leads/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete lead');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/leads'] });
      toast({
        title: "Lead eliminado",
        description: "El lead se ha eliminado correctamente."
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo eliminar el lead. Intente nuevamente.",
        variant: "destructive"
      });
    }
  });

  const handleViewLead = (lead: Lead) => {
    setSelectedLead(lead);
    setIsViewDialogOpen(true);
  };

  const handleEditLead = (lead: Lead) => {
    setSelectedLead(lead);
    setEditForm({
      firstName: lead.firstName,
      lastName: lead.lastName,
      email: lead.email,
      phone: lead.phone,
      motivoConsulta: lead.motivoConsulta,
      source: lead.source,
      status: lead.status
    });
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (selectedLead && editForm) {
      updateLeadMutation.mutate({
        id: selectedLead.id,
        updates: editForm
      });
    }
  };

  const handleDeleteLead = (leadId: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este lead?')) {
      deleteLeadMutation.mutate(leadId);
    }
  };

  const handleCallLead = (phone?: string) => {
    if (phone) {
      window.open(`tel:${phone}`, '_self');
    } else {
      toast({
        title: "Sin teléfono",
        description: "Este lead no tiene número de teléfono registrado.",
        variant: "destructive"
      });
    }
  };

  const handleEmailLead = (email: string) => {
    window.open(`mailto:${email}`, '_self');
  };

  if (isLoading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-spin w-8 h-8 border-2 border-[var(--legal-navy)] border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-gray-600">Cargando leads...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-600">Error al cargar los leads. Intente nuevamente.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-[var(--legal-navy)]">Gestión de Leads</h2>
          <p className="text-gray-600">Sistema CRM para seguimiento de prospectos</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-[var(--legal-gold)] text-[var(--legal-navy)]">
            <Download size={18} className="mr-2" />
            Exportar
          </Button>
          <Button className="bg-[var(--legal-navy)] hover:bg-[var(--legal-blue)]">
            <FileSpreadsheet size={18} className="mr-2" />
            Nuevo Lead
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="legal-card">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Buscar por nombre, email o motivo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los estados</SelectItem>
                <SelectItem value="recoleccion">Recolección</SelectItem>
                <SelectItem value="evaluacion">Evaluación</SelectItem>
                <SelectItem value="clasificacion">Clasificación</SelectItem>
                <SelectItem value="consulta">Consulta</SelectItem>
                <SelectItem value="seguimiento">Seguimiento</SelectItem>
                <SelectItem value="convertido">Convertido</SelectItem>
                <SelectItem value="perdido">Perdido</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sourceFilter} onValueChange={setSourceFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Fuente" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todas las fuentes</SelectItem>
                {uniqueSources.map((source) => (
                  <SelectItem key={source} value={source}>{source}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="legal-card">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-[var(--legal-navy)]">{(leads as Lead[]).length}</div>
            <div className="text-sm text-gray-600">Total Leads</div>
          </CardContent>
        </Card>
        <Card className="legal-card">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {(leads as Lead[]).filter((l: Lead) => l.status === 'convertido').length}
            </div>
            <div className="text-sm text-gray-600">Convertidos</div>
          </CardContent>
        </Card>
        <Card className="legal-card">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">
              {(leads as Lead[]).filter((l: Lead) => ['recoleccion', 'evaluacion', 'clasificacion', 'consulta'].includes(l.status)).length}
            </div>
            <div className="text-sm text-gray-600">En Proceso</div>
          </CardContent>
        </Card>
        <Card className="legal-card">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-[var(--legal-gold)]">
              {(leads as Lead[]).length > 0 ? Math.round(((leads as Lead[]).filter((l: Lead) => l.status === 'convertido').length / (leads as Lead[]).length) * 100) : 0}%
            </div>
            <div className="text-sm text-gray-600">Tasa Conversión</div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card className="legal-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[var(--legal-navy)]">
            <User size={20} />
            Leads Registrados ({filteredLeads.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-medium w-[200px]">Prospecto</th>
                  <th className="text-left p-4 font-medium">Contacto</th>
                  <th className="text-left p-4 font-medium">Motivo</th>
                  <th className="text-left p-4 font-medium">Fuente</th>
                  <th className="text-left p-4 font-medium">Estado</th>
                  <th className="text-left p-4 font-medium">Progreso</th>
                  <th className="text-left p-4 font-medium">Fecha</th>
                  <th className="text-left p-4 font-medium w-[100px]">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-8 text-gray-500 p-4">
                      {searchTerm || statusFilter !== "todos" || sourceFilter !== "todos" 
                        ? "No se encontraron leads con los filtros aplicados" 
                        : "No hay leads registrados aún"}
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead: Lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50 border-b">
                      <td className="p-4">
                        <div>
                          <div className="font-medium text-[var(--legal-navy)]">
                            {lead.firstName} {lead.lastName}
                          </div>
                          <div className="text-sm text-gray-500">ID: {lead.id.slice(0, 8)}...</div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail size={14} className="text-gray-400" />
                            {lead.email}
                          </div>
                          {lead.phone && (
                            <div className="flex items-center gap-2 text-sm">
                              <Phone size={14} className="text-gray-400" />
                              {lead.phone}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="max-w-[200px] truncate" title={lead.motivoConsulta}>
                          {lead.motivoConsulta || 'No especificado'}
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant="outline" className="text-xs">
                          {lead.source}
                        </Badge>
                      </td>
                      <td className="p-4">
                        {getStatusBadge(lead.status)}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${getProgressColor(lead.progreso)}`}
                              style={{ width: `${lead.progreso}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{lead.progreso}%</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar size={14} className="text-gray-400" />
                          {formatDate(lead.createdAt)}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            title="Ver detalles"
                            onClick={() => handleViewLead(lead)}
                          >
                            <Eye size={14} />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            title="Editar"
                            onClick={() => handleEditLead(lead)}
                          >
                            <Edit size={14} />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            title="Llamar"
                            onClick={() => handleCallLead(lead.phone)}
                          >
                            <Phone size={14} />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            title="Enviar email"
                            onClick={() => handleEmailLead(lead.email)}
                          >
                            <Mail size={14} />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            title="Eliminar"
                            onClick={() => handleDeleteLead(lead.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* View Lead Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detalles del Lead</DialogTitle>
          </DialogHeader>
          {selectedLead && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Nombre</Label>
                  <p className="text-sm">{selectedLead.firstName} {selectedLead.lastName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Email</Label>
                  <p className="text-sm">{selectedLead.email}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Teléfono</Label>
                  <p className="text-sm">{selectedLead.phone || 'No registrado'}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Fuente</Label>
                  <p className="text-sm">{selectedLead.source}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Estado</Label>
                  <p className="text-sm">{getStatusBadge(selectedLead.status)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Progreso</Label>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getProgressColor(selectedLead.progreso)}`}
                        style={{ width: `${selectedLead.progreso}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{selectedLead.progreso}%</span>
                  </div>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">Motivo de Consulta</Label>
                <p className="text-sm mt-1">{selectedLead.motivoConsulta || 'No especificado'}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs text-gray-500">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Creado</Label>
                  <p>{formatDate(selectedLead.createdAt)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Actualizado</Label>
                  <p>{formatDate(selectedLead.updatedAt)}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Lead Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Lead</DialogTitle>
          </DialogHeader>
          {selectedLead && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">Nombre</Label>
                  <Input
                    id="firstName"
                    value={editForm.firstName || ''}
                    onChange={(e) => setEditForm({...editForm, firstName: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Apellido</Label>
                  <Input
                    id="lastName"
                    value={editForm.lastName || ''}
                    onChange={(e) => setEditForm({...editForm, lastName: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={editForm.email || ''}
                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    value={editForm.phone || ''}
                    onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="source">Fuente</Label>
                  <Input
                    id="source"
                    value={editForm.source || ''}
                    onChange={(e) => setEditForm({...editForm, source: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="status">Estado</Label>
                  <Select 
                    value={editForm.status || ''} 
                    onValueChange={(value) => setEditForm({...editForm, status: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recoleccion">Recolección</SelectItem>
                      <SelectItem value="evaluacion">Evaluación</SelectItem>
                      <SelectItem value="clasificacion">Clasificación</SelectItem>
                      <SelectItem value="consulta">Consulta</SelectItem>
                      <SelectItem value="seguimiento">Seguimiento</SelectItem>
                      <SelectItem value="convertido">Convertido</SelectItem>
                      <SelectItem value="perdido">Perdido</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="motivoConsulta">Motivo de Consulta</Label>
                <Textarea
                  id="motivoConsulta"
                  value={editForm.motivoConsulta || ''}
                  onChange={(e) => setEditForm({...editForm, motivoConsulta: e.target.value})}
                  rows={3}
                />
              </div>
              <div className="flex justify-end gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setIsEditDialogOpen(false)}
                >
                  Cancelar
                </Button>
                <Button 
                  onClick={handleSaveEdit}
                  disabled={updateLeadMutation.isPending}
                  className="bg-[var(--legal-navy)] hover:bg-[var(--legal-blue)]"
                >
                  {updateLeadMutation.isPending ? (
                    <>
                      <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                      Guardando...
                    </>
                  ) : (
                    <>
                      <Check size={16} className="mr-2" />
                      Guardar Cambios
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}