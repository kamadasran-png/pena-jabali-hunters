import { useState } from "react";
import {
  Bell, Bookmark, Camera, ChevronDown, Compass, Home, Image,
  LogOut, Menu, MessageCircle, MoreHorizontal, PlayCircle, Plus,
  Search, Settings, ShieldCheck, ThumbsUp, Users, X
} from "lucide-react";

type NavItem = { label: string; icon: typeof Home };

const navigation: NavItem[] = [
  { label: "Inicio", icon: Home },
  { label: "Comunidad", icon: Users },
  { label: "Grupos", icon: Compass },
  { label: "JH TV", icon: PlayCircle },
  { label: "Blog", icon: Image },
];

const posts = [
  {
    id: 1,
    name: "Álvaro Martín",
    initials: "AM",
    role: "Socio · Caza menor",
    time: "Hace 18 min",
    text: "Una mañana de campo para disfrutar sin mirar el reloj. Lo mejor, como siempre, compartir la jornada y aprender unos de otros.",
    tags: ["#VidaDeCampo", "#CazaMenor"],
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Sendero entre árboles en un bosque",
    likes: 24,
    comments: 6,
  },
  {
    id: 2,
    name: "Marta Ruiz",
    initials: "MR",
    role: "Socia · Fotografía y naturaleza",
    time: "Hace 1 h",
    text: "A veces el mejor recuerdo de una salida es detenerse un momento y observar lo que tenemos alrededor.",
    tags: ["#Naturaleza", "#Fotografía"],
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Luz natural entre las copas de los árboles",
    likes: 18,
    comments: 3,
  },
];

function App() {
  const [active, setActive] = useState("Inicio");
  const [liked, setLiked] = useState<number[]>([]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);

  const toggleLike = (id: number) => {
    setLiked((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };
  const toggleSave = (id: number) => {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">JH</div>
          <div><strong>JABALÍ HUNTERS</strong><span>SOCIAL</span></div>
          <button className="icon-button mobile-close" aria-label="Cerrar menú" onClick={() => setMobileMenu(false)}><X size={19} /></button>
        </div>

        <div className="sidebar-label">MENÚ PRINCIPAL</div>
        <nav className="main-nav" aria-label="Navegación principal">
          {navigation.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-link ${active === label ? "active" : ""}`} onClick={() => { setActive(label); setMobileMenu(false); }}>
              <Icon size={19} strokeWidth={1.8} /><span>{label}</span>
              {label === "Comunidad" && <span className="nav-count">24</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-label groups-label">TUS ESPACIOS <button aria-label="Ver espacios"><Plus size={15} /></button></div>
        <button className="space-link" onClick={() => setActive("Caza mayor")}><span className="space-dot amber" />Caza mayor</button>
        <button className="space-link" onClick={() => setActive("Fotografía y naturaleza")}><span className="space-dot green" />Fotografía y naturaleza</button>
        <button className="space-link" onClick={() => setActive("Conversaciones generales")}><span className="space-dot blue" />Conversaciones generales</button>

        <div className="sidebar-bottom">
          <div className="membership-card">
            <div className="membership-icon"><ShieldCheck size={18} /></div>
            <div><strong>Comunidad JH</strong><span>Un punto de encuentro</span></div>
          </div>
          <button className="profile-mini" onClick={() => setActive("Mi perfil")}>
            <div className="avatar avatar-user">JP</div>
            <div className="profile-mini-copy"><strong>Tu perfil</strong><span>Ver cuenta</span></div>
            <Settings size={17} className="muted-icon" />
          </button>
        </div>
      </aside>

      {mobileMenu && <button className="mobile-scrim" aria-label="Cerrar menú" onClick={() => setMobileMenu(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu-button" aria-label="Abrir menú" onClick={() => setMobileMenu(true)}><Menu size={21} /></button>
            <div className="breadcrumb">Jabalí Hunters <span>/</span> <strong>{active}</strong></div>
          </div>
          <div className="topbar-actions">
            <label className="search-box"><Search size={17} /><input aria-label="Buscar" placeholder="Buscar en la comunidad..." /></label>
            <button className="icon-button notification-button" aria-label="Notificaciones"><Bell size={19} /><i /></button>
            <button className="top-avatar" aria-label="Abrir perfil">JP</button>
          </div>
        </header>

        <div className="page-content">
          <div className="demo-notice"><span className="demo-dot" /> VISTA DE DEMOSTRACIÓN <span>·</span> Contenido y perfiles ficticios</div>

          <section className="welcome-row">
            <div>
              <p className="eyebrow">EL PUNTO DE ENCUENTRO</p>
              <h1>{active === "Inicio" ? "La comunidad, en marcha." : active}</h1>
              <p className="welcome-subtitle">Comparte experiencias, descubre historias y conecta con otros apasionados del campo.</p>
            </div>
            <button className="primary-button" onClick={() => document.getElementById("composer")?.scrollIntoView({ behavior: "smooth" })}><Plus size={18} /> Crear publicación</button>
          </section>

          <section className="hero-card">
            <div className="hero-copy">
              <span className="hero-kicker">PEÑA JABALÍ HUNTERS</span>
              <h2>Unidos por el campo.<br /><em>Conectados por la pasión.</em></h2>
              <p>Un espacio para compartir jornadas, conocimientos, fotografías y buenos momentos.</p>
              <button className="hero-link" onClick={() => setActive("Comunidad")}>Descubrir la comunidad <span>→</span></button>
            </div>
            <div className="hero-stats">
              <div><strong>01</strong><span>Una comunidad</span></div>
              <div><strong>100%</strong><span>Pasión por el campo</span></div>
            </div>
          </section>

          <div className="content-grid">
            <section className="feed-column">
              <div className="section-heading"><div><p className="eyebrow">LO QUE SE MUEVE</p><h2>Últimas publicaciones</h2></div><button className="filter-button">Más recientes <ChevronDown size={16} /></button></div>

              <div className="composer" id="composer">
                <div className="avatar avatar-user">JP</div>
                <div className="composer-main">
                  <button className="composer-prompt" onClick={() => alert("La publicación estará disponible cuando se conecte el sistema de cuentas.")}>¿Qué quieres compartir con la comunidad?</button>
                  <div className="composer-footer">
                    <div className="composer-tools"><span><Camera size={17} /> Foto</span><span><PlayCircle size={17} /> Vídeo</span></div>
                    <span className="privacy-chip">Público <ChevronDown size={13} /></span>
                  </div>
                </div>
              </div>

              {posts.map((post) => {
                const isLiked = liked.includes(post.id);
                const isSaved = saved.includes(post.id);
                return (
                  <article className="post-card" key={post.id}>
                    <div className="post-header">
                      <div className="avatar">{post.initials}</div>
                      <div className="post-author"><strong>{post.name}</strong><span>{post.role} <i>·</i> {post.time}</span></div>
                      <button className="icon-button post-more" aria-label="Más opciones"><MoreHorizontal size={21} /></button>
                    </div>
                    <p className="post-text">{post.text}</p>
                    <div className="post-tags">{post.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <img className="post-image" src={post.image} alt={post.imageAlt} />
                    <div className="post-summary"><span>{post.likes + (isLiked ? 1 : 0)} me gusta</span><span>{post.comments} comentarios</span></div>
                    <div className="post-actions">
                      <button className={isLiked ? "action-active" : ""} onClick={() => toggleLike(post.id)}><ThumbsUp size={17} /> Me gusta</button>
                      <button onClick={() => alert("Los comentarios se habilitarán al conectar las cuentas.")}><MessageCircle size={17} /> Comentar</button>
                      <button className={isSaved ? "action-active" : ""} onClick={() => toggleSave(post.id)}><Bookmark size={17} /> {isSaved ? "Guardado" : "Guardar"}</button>
                    </div>
                  </article>
                );
              })}
            </section>

            <aside className="right-column">
              <section className="side-card">
                <div className="side-card-heading"><h3>Tu comunidad</h3><span className="live-dot" /></div>
                <p className="side-intro">Un espacio compartido para aprender, participar y disfrutar.</p>
                <div className="community-stat"><div className="stat-icon"><Users size={18} /></div><div><strong>Comunidad abierta</strong><span>Conoce a sus miembros</span></div></div>
                <div className="community-stat"><div className="stat-icon"><MessageCircle size={18} /></div><div><strong>Conversaciones</strong><span>Ideas y experiencias</span></div></div>
                <button className="outline-button" onClick={() => setActive("Comunidad")}>Explorar comunidad <span>→</span></button>
              </section>

              <section className="side-card spaces-card">
                <div className="side-card-heading"><h3>Espacios destacados</h3><button onClick={() => setActive("Grupos")}>Ver todos</button></div>
                <div className="featured-space"><div className="space-thumb thumb-forest"><Compass size={19} /></div><div><strong>Caza mayor</strong><span>Jornadas y experiencias</span></div><ChevronDown size={16} className="space-arrow" /></div>
                <div className="featured-space"><div className="space-thumb thumb-leaf"><Camera size={19} /></div><div><strong>Fotografía y naturaleza</strong><span>Imágenes del campo</span></div><ChevronDown size={16} className="space-arrow" /></div>
                <div className="featured-space"><div className="space-thumb thumb-sand"><Users size={19} /></div><div><strong>Conversaciones generales</strong><span>El punto de encuentro</span></div><ChevronDown size={16} className="space-arrow" /></div>
              </section>

              <div className="side-footer">Jabalí Hunters Social <span>·</span> Comunidad y respeto</div>
            </aside>
          </div>
          <footer className="page-footer">JABALÍ HUNTERS SOCIAL <span>·</span> Una comunidad para compartir la pasión por el campo.</footer>
        </div>
      </main>
    </div>
  );
}

export default App;