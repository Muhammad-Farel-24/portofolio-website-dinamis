"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Save, LogOut, Plus, Trash2, User, Folder, Briefcase, FileText, Share2, CheckCircle, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [message, setMessage] = useState({ text: '', type: '' });
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('admin_auth');
    if (!auth) {
      router.push('/admin/login');
      return;
    }

    fetch('/api/content')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      });
  }, [router]);

  const showNotification = (text: string, type: 'success' | 'error') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) showNotification('Perubahan berhasil disimpan!', 'success');
      else throw new Error();
    } catch (e) {
      showNotification('Gagal menyimpan data.', 'error');
    }
    setSaving(false);
  };

  if (loading) return <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#0a0a0a]">
    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    <p className="text-gray-400">Menyiapkan Dashboard...</p>
  </div>;

  const tabs = [
    { id: 'profile', icon: <User size={18} />, label: 'Profil' },
    { id: 'projects', icon: <Folder size={18} />, label: 'Proyek' },
    { id: 'experience', icon: <Briefcase size={18} />, label: 'Pengalaman' },
    { id: 'articles', icon: <FileText size={18} />, label: 'Artikel' },
    { id: 'contact', icon: <Share2 size={18} />, label: 'Kontak' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 glass border-b border-white/5 px-8 py-4 flex justify-between items-center backdrop-blur-xl">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-sm">A</div>
          Admin Panel
        </h1>
        <div className="flex gap-4">
          <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all disabled:opacity-50">
            {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Save size={18} />}
            Simpan
          </button>
          <button onClick={() => { localStorage.removeItem('admin_auth'); router.push('/admin/login'); }} className="p-2 glass hover:bg-red-500/20 text-red-500 rounded-xl transition-all">
            <LogOut size={20} />
          </button>
        </div>
      </div>

      {/* Notification */}
      {message.text && (
        <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-[60] px-6 py-3 rounded-2xl flex items-center gap-3 animate-fade-in-down shadow-2xl ${message.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
          {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          {message.text}
        </div>
      )}

      <div className="max-w-7xl mx-auto p-8 grid lg:grid-cols-[250px_1fr] gap-12">
        {/* Sidebar Nav */}
        <aside className="space-y-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-medium ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'hover:bg-white/5 text-gray-400'}`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </aside>

        {/* Content Area */}
        <main className="space-y-8 animate-fade-in-down">
          
          {/* Profile Section */}
          {activeTab === 'profile' && (
            <div className="glass p-8 rounded-3xl space-y-6">
              <h2 className="text-2xl font-bold mb-4">Edit Informasi Profil</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-500 block mb-2">Nama Lengkap</label>
                  <input className="w-full p-4 glass rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" value={data.profile.name} onChange={e => setData({...data, profile: {...data.profile, name: e.target.value}})} />
                </div>
                <div>
                  <label className="text-sm text-gray-500 block mb-2">Profesi / Tagline</label>
                  <input className="w-full p-4 glass rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" value={data.profile.profession} onChange={e => setData({...data, profile: {...data.profile, profession: e.target.value}})} />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm text-gray-500 block mb-2">URL Foto Profil</label>
                  <input className="w-full p-4 glass rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" value={data.profile.profile_photo} onChange={e => setData({...data, profile: {...data.profile, profile_photo: e.target.value}})} />
                  {data.profile.profile_photo && <img src={data.profile.profile_photo} className="mt-4 w-20 h-20 rounded-full object-cover border border-white/10" alt="Preview" />}
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm text-gray-500 block mb-2">Deskripsi Singkat</label>
                  <textarea className="w-full p-4 glass rounded-xl h-32 focus:ring-2 focus:ring-blue-500 outline-none" value={data.profile.description} onChange={e => setData({...data, profile: {...data.profile, description: e.target.value}})} />
                </div>
              </div>
            </div>
          )}

          {/* Projects Section */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Daftar Proyek</h2>
                <button onClick={() => setData({...data, projects: [...data.projects, { id: Date.now().toString(), project_title: 'Proyek Baru', project_description: '', technologies_used: [], project_image: '', project_demo_link: '#', project_github_link: '#' }]})} className="bg-blue-600 p-3 rounded-xl hover:bg-blue-700 transition-all flex items-center gap-2">
                  <Plus size={20} /> Tambah Proyek
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {data.projects.map((p: any, idx: number) => (
                  <div key={p.id} className="glass p-6 rounded-3xl relative border border-white/5">
                    <button onClick={() => { const n = [...data.projects]; n.splice(idx, 1); setData({...data, projects: n})}} className="absolute top-4 right-4 text-red-500 hover:scale-110 transition-all"><Trash2 size={20} /></button>
                    <input className="w-full bg-transparent border-b border-white/10 p-2 mb-4 font-bold text-lg outline-none focus:border-blue-500" value={p.project_title} placeholder="Judul Proyek" onChange={e => { const n = [...data.projects]; n[idx].project_title = e.target.value; setData({...data, projects: n})}} />
                    <textarea className="w-full bg-white/5 rounded-xl p-3 text-sm h-24 mb-4 outline-none" value={p.project_description} placeholder="Deskripsi" onChange={e => { const n = [...data.projects]; n[idx].project_description = e.target.value; setData({...data, projects: n})}} />
                    <input className="w-full bg-white/5 rounded-lg p-2 text-xs mb-2 outline-none" value={p.project_image} placeholder="URL Gambar" onChange={e => { const n = [...data.projects]; n[idx].project_image = e.target.value; setData({...data, projects: n})}} />
                    <div className="grid grid-cols-2 gap-2 mt-4">
                      <input className="p-2 bg-white/5 rounded text-xs outline-none" value={p.project_demo_link} placeholder="Link Demo" onChange={e => { const n = [...data.projects]; n[idx].project_demo_link = e.target.value; setData({...data, projects: n})}} />
                      <input className="p-2 bg-white/5 rounded text-xs outline-none" value={p.project_github_link} placeholder="Link GitHub" onChange={e => { const n = [...data.projects]; n[idx].project_github_link = e.target.value; setData({...data, projects: n})}} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Experience Section */}
          {activeTab === 'experience' && (
             <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Pengalaman Kerja</h2>
                <button onClick={() => setData({...data, experience: [...data.experience, { id: Date.now().toString(), posisi: 'Posisi Baru', perusahaan: '', tahun: '', deskripsi: '' }]})} className="bg-blue-600 p-3 rounded-xl hover:bg-blue-700 transition-all">
                  <Plus size={20} />
                </button>
              </div>
              <div className="space-y-4">
                {data.experience.map((ex: any, idx: number) => (
                  <div key={ex.id} className="glass p-6 rounded-3xl grid md:grid-cols-[1fr_2fr] gap-6 relative">
                    <button onClick={() => { const n = [...data.experience]; n.splice(idx, 1); setData({...data, experience: n})}} className="absolute top-4 right-4 text-red-500"><Trash2 size={18} /></button>
                    <div className="space-y-3">
                      <input className="w-full p-3 glass rounded-xl text-sm" value={ex.posisi} placeholder="Posisi" onChange={e => { const n = [...data.experience]; n[idx].posisi = e.target.value; setData({...data, experience: n})}} />
                      <input className="w-full p-3 glass rounded-xl text-sm" value={ex.perusahaan} placeholder="Perusahaan" onChange={e => { const n = [...data.experience]; n[idx].perusahaan = e.target.value; setData({...data, experience: n})}} />
                      <input className="w-full p-3 glass rounded-xl text-sm" value={ex.tahun} placeholder="Tahun (e.g 2022-2024)" onChange={e => { const n = [...data.experience]; n[idx].tahun = e.target.value; setData({...data, experience: n})}} />
                    </div>
                    <textarea className="w-full p-4 glass rounded-xl h-full text-sm outline-none" value={ex.deskripsi} placeholder="Deskripsi Pekerjaan" onChange={e => { const n = [...data.experience]; n[idx].deskripsi = e.target.value; setData({...data, experience: n})}} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Articles Section */}
          {activeTab === 'articles' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Manajemen Artikel</h2>
                <button onClick={() => setData({...data, articles: [...data.articles, { id: Date.now().toString(), title: 'Judul Artikel', cover_image: '', content: '', article_link: '#', date: new Date().toISOString().split('T')[0] }]})} className="bg-blue-600 p-3 rounded-xl">
                  <Plus size={20} />
                </button>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {data.articles.map((art: any, idx: number) => (
                  <div key={art.id} className="glass p-6 rounded-3xl space-y-4 relative">
                    <button onClick={() => { const n = [...data.articles]; n.splice(idx, 1); setData({...data, articles: n})}} className="absolute top-4 right-4 text-red-500"><Trash2 size={18} /></button>
                    <input className="w-full p-3 glass rounded-xl font-bold" value={art.title} placeholder="Judul Artikel" onChange={e => { const n = [...data.articles]; n[idx].title = e.target.value; setData({...data, articles: n})}} />
                    <input className="w-full p-3 glass rounded-xl text-xs" value={art.cover_image} placeholder="URL Cover Image" onChange={e => { const n = [...data.articles]; n[idx].cover_image = e.target.value; setData({...data, articles: n})}} />
                    <input className="w-full p-3 glass rounded-xl text-xs" value={art.article_link} placeholder="Link Artikel (e.g Medium)" onChange={e => { const n = [...data.articles]; n[idx].article_link = e.target.value; setData({...data, articles: n})}} />
                    <div className="text-xs text-gray-500 italic">Terakhir diupdate: {art.date}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact Section */}
          {activeTab === 'contact' && (
            <div className="glass p-8 rounded-3xl space-y-6">
              <h2 className="text-2xl font-bold mb-4">Informasi Kontak & Sosial</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-500 block mb-2">Email</label>
                  <input className="w-full p-4 glass rounded-xl" value={data.contact.email} onChange={e => setData({...data, contact: {...data.contact, email: e.target.value}})} />
                </div>
                <div>
                  <label className="text-sm text-gray-500 block mb-2">WhatsApp (Format: 628xxx)</label>
                  <input className="w-full p-4 glass rounded-xl" value={data.contact.whatsapp} onChange={e => setData({...data, contact: {...data.contact, whatsapp: e.target.value}})} />
                </div>
                <div>
                  <label className="text-sm text-gray-500 block mb-2">Instagram Link</label>
                  <input className="w-full p-4 glass rounded-xl" value={data.contact.instagram} onChange={e => setData({...data, contact: {...data.contact, instagram: e.target.value}})} />
                </div>
                <div>
                  <label className="text-sm text-gray-500 block mb-2">LinkedIn Link</label>
                  <input className="w-full p-4 glass rounded-xl" value={data.contact.linkedin} onChange={e => setData({...data, contact: {...data.contact, linkedin: e.target.value}})} />
                </div>
                <div>
                  <label className="text-sm text-gray-500 block mb-2">GitHub Link</label>
                  <input className="w-full p-4 glass rounded-xl" value={data.contact.github} onChange={e => setData({...data, contact: {...data.contact, github: e.target.value}})} />
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
