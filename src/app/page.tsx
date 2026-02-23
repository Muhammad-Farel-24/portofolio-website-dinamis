import Navbar from '@/components/Navbar';
import content from '@/data/content.json';
import { Github, Linkedin, Instagram, Download, ExternalLink, Mail, MessageCircle } from 'lucide-react';

export default function Home() {
  const { profile, contact, projects, experience, articles, skills, tools } = content;

  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full -z-10" />

      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="w-32 h-32 rounded-full overflow-hidden mb-8 border-4 border-blue-500/20 p-1">
             <img src={profile.profile_photo} alt={profile.name} className="w-full h-full rounded-full object-cover" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
            Halo, Saya <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">{profile.name}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl">{profile.profession}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" className="px-8 py-3 bg-green-600 hover:bg-green-700 rounded-full font-medium transition-all transform hover:scale-105 flex items-center gap-2">
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a href={profile.cv_link} className="px-8 py-3 glass hover:bg-white/20 rounded-full font-medium transition-all flex items-center gap-2">
              <Download size={18} /> Download CV
            </a>
          </div>
          <div className="mt-12 flex gap-6 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
            {contact.github && <a href={contact.github} target="_blank"><Github size={24} /></a>}
            {contact.linkedin && <a href={contact.linkedin} target="_blank"><Linkedin size={24} /></a>}
            {contact.instagram && <a href={contact.instagram} target="_blank"><Instagram size={24} /></a>}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center underline decoration-blue-500 underline-offset-8">Tentang Saya</h2>
          <div className="glass p-8 rounded-3xl">
            <p className="text-lg leading-relaxed mb-8 text-gray-300">{profile.description}</p>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-6">Keahlian</h3>
                <div className="space-y-4">
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1 text-sm text-gray-400">
                        <span>{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="w-full bg-white/5 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full transition-all duration-1000" style={{ width: `${skill.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-6">Tools</h3>
                <div className="flex flex-wrap gap-3">
                  {tools.map((tool) => (
                    <span key={tool} className="px-4 py-2 glass rounded-lg text-sm text-gray-300">{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Proyek Unggulan</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="group glass rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img src={project.project_image} alt={project.project_title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.project_title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.project_description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies_used.map((t) => (
                      <span key={t} className="text-[10px] uppercase tracking-wider px-2 py-1 bg-blue-500/10 text-blue-400 rounded">{t}</span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center">
                    <a href={project.project_github_link} target="_blank" className="text-sm hover:text-blue-500 flex items-center gap-1 transition-colors"><Github size={16} /> GitHub</a>
                    <a href={project.project_demo_link} target="_blank" className="text-sm hover:text-blue-500 flex items-center gap-1 transition-colors"><ExternalLink size={16} /> Demo</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Pengalaman Kerja</h2>
          <div className="space-y-8">
            {experience.map((exp) => (
              <div key={exp.id} className="relative pl-8 border-l border-blue-500/30 ml-4">
                <div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-[9px] top-0" />
                <div className="glass p-6 rounded-2xl">
                  <span className="text-blue-500 text-sm font-bold uppercase">{exp.tahun}</span>
                  <h3 className="text-xl font-bold mt-1">{exp.posisi}</h3>
                  <p className="text-gray-400 mb-4">{exp.perusahaan}</p>
                  <p className="text-sm leading-relaxed text-gray-300">{exp.deskripsi}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Artikel Terbaru</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((post) => (
              <article key={post.id} className="glass rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all">
                <img src={post.cover_image} alt={post.title} className="w-full h-40 object-cover" />
                <div className="p-6">
                  <span className="text-xs text-blue-500 font-semibold">{post.date}</span>
                  <h3 className="text-lg font-bold mt-2 mb-3 line-clamp-2">{post.title}</h3>
                  <a href={post.article_link} target="_blank" className="text-blue-500 text-sm font-medium flex items-center gap-2 hover:underline">
                    Baca Artikel <ExternalLink size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Kontak</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">Mari Berkolaborasi!</h3>
              <p className="text-gray-400">Pilih platform yang paling nyaman bagi Anda untuk menghubungi saya.</p>
              <div className="grid grid-cols-2 gap-4">
                <a href={`mailto:${contact.email}`} className="glass p-4 rounded-xl flex items-center gap-3 hover:bg-white/10 transition-all">
                  <Mail className="text-blue-500" /> <span>Email</span>
                </a>
                <a href={`https://wa.me/${contact.whatsapp}`} className="glass p-4 rounded-xl flex items-center gap-3 hover:bg-white/10 transition-all">
                  <MessageCircle className="text-green-500" /> <span>WhatsApp</span>
                </a>
              </div>
            </div>
            <form className="space-y-4">
              <input type="text" placeholder="Nama Anda" className="w-full p-4 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <textarea placeholder="Pesan" rows={4} className="w-full p-4 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <button type="button" className="w-full py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all transform hover:scale-[1.02]">Kirim Pesan</button>
            </form>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>&copy; 2026 {profile.name}. Portofolio Modern.</p>
      </footer>
    </main>
  );
}
