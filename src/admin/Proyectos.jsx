import React, { useState, useEffect } from 'react';
import { 
  FolderCode, Key, Database, Plus, Loader2, Save, Trash2, Edit3, Search, Globe, User 
} from 'lucide-react';
import Swal from 'sweetalert2';

export default function Proyectos({ darkMode }) {
  const [proyectos, setProyectos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    nombre_cliente: '', url_sitio: '', db_nombre: '', 
    db_usuario: '', db_password: '', estado: 'desarrollo'
  });

  const API_URL = 'https://senk.senk.host/api/v1/proyectos.php';

  const senkAlert = Swal.mixin({
    background: '#051e26',
    color: '#fff',
    confirmButtonColor: '#3b82f6',
    borderRadius: '2rem',
    customClass: { popup: 'border border-white/10 backdrop-blur-xl' }
  });

  const fetchProyectos = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      if (Array.isArray(data)) setProyectos(data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProyectos(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { ...form, id: editingId, action: 'update' } : form)
      });
      setShowModal(false);
      resetForm();
      fetchProyectos();
      senkAlert.fire({ icon: 'success', title: 'ASSET REGISTRADO', timer: 1500, showConfirmButton: false });
    } catch (err) { senkAlert.fire('ERROR', 'Fallo de conexión', 'error'); }
    finally { setSaving(false); }
  };

  const deleteProyecto = async (id) => {
    const result = await senkAlert.fire({
      title: '¿ELIMINAR ASSET?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'BORRAR',
      cancelButtonText: 'CANCELAR'
    });
    if (result.isConfirmed) {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action: 'delete' })
      });
      fetchProyectos();
    }
  };

  const openEdit = (p) => { setEditingId(p.id); setForm(p); setShowModal(true); };
  const resetForm = () => { setForm({ nombre_cliente: '', url_sitio: '', db_nombre: '', db_usuario: '', db_password: '', estado: 'desarrollo' }); setEditingId(null); };

  const filteredProyectos = proyectos.filter(p => {
    const matchesSearch = p.nombre_cliente.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'todos' || p.estado === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 md:p-10 text-white bg-transparent min-h-screen">
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter">PROJECT <span className="text-blue-500">VAULT</span></h1>
          <div className="relative mt-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Buscar cliente..." 
              className="bg-[#051e26] border border-white/5 rounded-2xl py-4 pl-12 pr-4 outline-none w-full md:w-80 transition-all focus:border-blue-500 text-white" 
              onChange={(e) => setSearchTerm(e.target.value)} 
            />
          </div>
        </div>
        <button onClick={() => { resetForm(); setShowModal(true); }} className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-[2rem] font-black uppercase flex items-center gap-3 transition-all shadow-xl shadow-blue-600/20 active:scale-95">
          <Plus size={24} /> Nuevo Proyecto
        </button>
      </header>

      {/* FILTROS */}
      <div className="flex flex-wrap gap-3 mb-10">
        {['todos', 'producción', 'mantenimiento', 'desarrollo'].map(status => (
          <button 
            key={status} 
            onClick={() => setFilterStatus(status)} 
            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all border ${
              filterStatus === status ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-[#051e26] border-white/5 text-gray-500 hover:text-white'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* GRID DE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {loading ? (
          <div className="col-span-full flex flex-col items-center py-20">
            <Loader2 className="animate-spin text-blue-500 mb-4" size={48} />
          </div>
        ) : filteredProyectos.map(p => (
          <div key={p.id} className="bg-[#051e26] border border-white/5 rounded-[3rem] p-8 shadow-2xl relative">
            <div className="flex justify-between mb-8">
              <div className={`p-4 rounded-2xl ${
                p.estado === 'producción' ? 'text-emerald-500 bg-emerald-500/10' : 
                p.estado === 'mantenimiento' ? 'text-orange-500 bg-orange-500/10' : 
                'text-blue-500 bg-blue-500/10'
              }`}>
                <FolderCode size={28} />
              </div>
              <span className={`text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border h-fit ${
                p.estado === 'producción' ? 'border-emerald-500/30 text-emerald-500' : 
                p.estado === 'mantenimiento' ? 'border-orange-500/30 text-orange-500' : 
                'border-blue-500/30 text-blue-500'
              }`}>
                {p.estado}
              </span>
            </div>
            
            <h3 className="text-2xl font-black uppercase mb-1">{p.nombre_cliente}</h3>
            <p className="text-blue-400/50 text-xs mb-8">{p.url_sitio || 'internal.senk.host'}</p>
            
            <div className="space-y-3 mb-8">
              <div className="p-4 rounded-2xl flex items-center gap-4 bg-black/30 border border-white/5">
                <Database size={18} className="text-gray-600"/><span className="text-sm font-mono text-gray-300 truncate">{p.db_nombre || 'N/A'}</span>
              </div>
              <div className="p-4 rounded-2xl flex items-center justify-between bg-black/30 border border-white/5">
                <div className="flex items-center gap-4">
                  <Key size={18} className="text-gray-600"/><span className="text-sm font-mono text-gray-300">••••••••</span>
                </div>
                <button 
                  onClick={() => senkAlert.fire('DB ACCESS', p.db_password, 'info')} 
                  className="text-[10px] font-black bg-white/5 hover:bg-white/10 text-white px-3 py-1 rounded-lg transition-all"
                >
                  VIEW
                </button>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => openEdit(p)} 
                className="flex-1 p-4 rounded-2xl text-[10px] font-black uppercase flex items-center justify-center gap-2 bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
              >
                <Edit3 size={14}/> Editar
              </button>
              <button 
                onClick={() => deleteProyecto(p.id)} 
                className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white p-4 rounded-2xl transition-all border border-red-500/20"
              >
                <Trash2 size={18}/>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL CON FORMULARIO COMPLETO RESTAURADO */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setShowModal(false)}></div>
          <div className="w-full max-w-2xl rounded-[3rem] p-8 md:p-12 relative z-[110] border border-white/10 bg-[#051e26] text-white overflow-y-auto max-h-[90vh]">
            <h2 className="text-3xl font-black uppercase italic mb-8">Asset <span className="text-blue-500">Registry</span></h2>
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* CLIENTE */}
              <div className="col-span-full">
                <label className="text-[10px] font-black text-gray-500 uppercase ml-2 mb-2 block">Nombre del Cliente</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                  <input required className="w-full rounded-2xl p-4 pl-12 bg-black/40 border border-white/5 focus:border-blue-500 outline-none transition-all" value={form.nombre_cliente} onChange={e => setForm({...form, nombre_cliente: e.target.value})} />
                </div>
              </div>

              {/* URL SITIO */}
              <div className="col-span-full">
                <label className="text-[10px] font-black text-gray-500 uppercase ml-2 mb-2 block">URL del Sitio</label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                  <input className="w-full rounded-2xl p-4 pl-12 bg-black/40 border border-white/5 focus:border-blue-500 outline-none transition-all" value={form.url_sitio} onChange={e => setForm({...form, url_sitio: e.target.value})} />
                </div>
              </div>

              {/* BASE DE DATOS */}
              <div>
                <label className="text-[10px] font-black text-gray-500 uppercase ml-2 mb-2 block">Nombre Database</label>
                <input className="w-full rounded-2xl p-4 bg-black/40 border border-white/5 focus:border-blue-500 outline-none transition-all" value={form.db_nombre} onChange={e => setForm({...form, db_nombre: e.target.value})} />
              </div>

              {/* ESTADO */}
              <div>
                <label className="text-[10px] font-black text-gray-500 uppercase ml-2 mb-2 block">Estado</label>
                <select className="w-full rounded-2xl p-4 bg-black/40 border border-white/5 focus:border-blue-500 outline-none appearance-none" value={form.estado} onChange={e => setForm({...form, estado: e.target.value})}>
                  <option value="desarrollo" className="bg-[#051e26]">Desarrollo</option>
                  <option value="producción" className="bg-[#051e26]">Producción</option>
                  <option value="mantenimiento" className="bg-[#051e26]">Mantenimiento</option>
                </select>
              </div>

              {/* USUARIO DB */}
              <div>
                <label className="text-[10px] font-black text-gray-500 uppercase ml-2 mb-2 block">Usuario DB</label>
                <input className="w-full rounded-2xl p-4 bg-black/40 border border-white/5 focus:border-blue-500 outline-none transition-all" value={form.db_usuario} onChange={e => setForm({...form, db_usuario: e.target.value})} />
              </div>

              {/* PASSWORD DB */}
              <div>
                <label className="text-[10px] font-black text-gray-500 uppercase ml-2 mb-2 block">Password DB</label>
                <input className="w-full rounded-2xl p-4 bg-black/40 border border-white/5 focus:border-blue-500 outline-none transition-all" value={form.db_password} onChange={e => setForm({...form, db_password: e.target.value})} />
              </div>

              <button disabled={saving} className="col-span-full bg-blue-600 p-5 rounded-3xl font-black uppercase text-white shadow-xl shadow-blue-600/20 active:scale-95 transition-all mt-4">
                {saving ? <Loader2 className="animate-spin mx-auto" size={24}/> : <><Save size={20} className="inline mr-2" /> Guardar Protocolo</>}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}