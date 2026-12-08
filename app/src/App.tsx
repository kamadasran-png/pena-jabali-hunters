import { useMemo, useState, type ReactNode } from "react";
import { Bell, Bookmark, Camera, Check, ChevronRight, CirclePlay, Compass, Home, Image, Mail, Menu, MessageCircle, MoreHorizontal, Play, Plus, Search, Settings, ShieldCheck, ThumbsUp, UserRound, Users, Video, X } from "lucide-react";

type Page = "Inicio" | "Comunidad" | "Grupos" | "JH TV" | "Blog" | "Mi perfil" | "Comunicados";
const nav: {label:Page; icon: typeof Home}[] = [{label:"Inicio",icon:Home},{label:"Comunidad",icon:Users},{label:"Grupos",icon:Compass},{label:"JH TV",icon:CirclePlay},{label:"Blog",icon:Image},{label:"Mi perfil",icon:UserRound}];
const posts = [
{id:1,name:"Álvaro Martín",initials:"AM",topic:"Caza menor",time:"Hace 18 min",text:"Una mañana de campo para disfrutar sin mirar el reloj. Lo mejor, como siempre, compartir la jornada y aprender unos de otros.",tags:["Vida de campo","Caza menor"],image:"https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=85",alt:"Sendero entre árboles",likes:24,comments:6},
{id:2,name:"Marta Ruiz",initials:"MR",topic:"Fotografía y naturaleza",time:"Hace 1 h",text:"A veces el mejor recuerdo de una salida es detenerse un momento y observar lo que tenemos alrededor.",tags:["Naturaleza","Fotografía"],image:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85",alt:"Luz entre las copas de los árboles",likes:18,comments:3},
{id:3,name:"Sergio López",initials:"SL",topic:"Caza mayor",time:"Ayer",text:"Preparando la próxima salida con respeto por el entorno y mucha ilusión. ¿Qué equipo no puede faltar en vuestra mochila?",tags:["Caza mayor","Preparación"],image:"https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=85",alt:"Bosque de montaña",likes:31,comments:9}
];
const people=[{name:"Álvaro Martín",initials:"AM",town:"Albacete",interests:"Caza menor · Perros"},{name:"Marta Ruiz",initials:"MR",town:"Valencia",interests:"Fotografía · Naturaleza"},{name:"Sergio López",initials:"SL",town:"Cuenca",interests:"Caza mayor · Recechos"},{name:"Elena García",initials:"EG",town:"Alicante",interests:"Perros de caza · Campo"}];
const groups=[
{id:1,title:"Caza mayor",desc:"Jornadas, recechos, aguardos y experiencias.",members:86,kind:"Modalidades",image:"https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85"},
{id:2,title:"Fotografía y naturaleza",desc:"Imágenes, fauna, paisajes y momentos del campo.",members:124,kind:"Naturaleza",image:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85"},
{id:3,title:"Conversaciones generales",desc:"Un espacio para charlar y conocernos mejor.",members:153,kind:"Comunidad",image:"https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=85"},
{id:4,title:"Perros de caza",desc:"Cuidados, adiestramiento y experiencias.",members:67,kind:"Afición",image:"https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85"},
{id:5,title:"Caza menor",desc:"Perdiz, conejo, liebre y jornadas compartidas.",members:92,kind:"Modalidades",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85"},
{id:6,title:"Cetrería y tradición",desc:"Cultura cinegética y conocimiento.",members:41,kind:"Cultura",image:"https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=900&q=85"}];
const videos=[
{id:1,title:"La vida del bosque en otoño",kind:"Naturaleza",duration:"08:42",image:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85",desc:"Un recorrido visual por los paisajes y sonidos del monte."},
{id:2,title:"Una jornada al amanecer",kind:"Jornadas",duration:"12:16",image:"https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=85",desc:"Preparativos, compañerismo y respeto por el entorno."}];
const articles=[
{id:1,title:"El valor de conservar nuestros paisajes",kind:"Naturaleza",date:"02 dic 2026",image:"https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=85",excerpt:"El cuidado del entorno forma parte de nuestra manera de entender el campo.",body:"Conservar el paisaje es una tarea compartida. Conocer el territorio, respetar sus ciclos y cuidar los espacios naturales ayuda a mantener viva una relación responsable con el campo. La observación, la limpieza y la transmisión de buenas prácticas forman parte de ese compromiso."},
{id:2,title:"Tradición, convivencia y cultura cinegética",kind:"Cultura",date:"28 nov 2026",image:"https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=85",excerpt:"Las experiencias compartidas y el respeto mutuo mantienen viva una cultura.",body:"La cultura cinegética también se construye con convivencia, conocimiento y responsabilidad. Escuchar a quienes llevan años en el campo y acompañar a quienes empiezan permite compartir experiencias y conservar tradiciones desde el respeto."},
{id:3,title:"Consejos para fotografiar la naturaleza",kind:"Fotografía",date:"21 nov 2026",image:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85",excerpt:"Paciencia, luz y discreción para captar el entorno sin alterarlo.",body:"La fotografía de naturaleza exige paciencia y discreción. Aprovechar la luz disponible, mantener una distancia prudente y evitar alterar el comportamiento de los animales son principios básicos para conseguir imágenes respetuosas con el entorno."}];
const gallery=["photo-1473448912268-2022ce9509d8","photo-1448375240586-882707db888b","photo-1511497584788-876760111969","photo-1500530855697-b586d89ba3ee","photo-1474511320723-9a56873867b5","photo-1500534623283-312aade485b7"].map(id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`);

export default function App(){
const [page,setPage]=useState<Page>("Inicio"),[menu,setMenu]=useState(false),[query,setQuery]=useState(""),[panel,setPanel]=useState<"notifications"|"messages"|null>(null),[feedPosts,setFeedPosts]=useState(posts),[composerOpen,setComposerOpen]=useState(false),[liked,setLiked]=useState<number[]>([]),[saved,setSaved]=useState<number[]>([]),[following,setFollowing]=useState<string[]>([]),[hiddenPosts,setHiddenPosts]=useState<number[]>([]),[joined,setJoined]=useState<number[]>([2]),[group,setGroup]=useState<number|null>(null),[article,setArticle]=useState<number|null>(null),[video,setVideo]=useState<number|null>(null),[selectedPerson,setSelectedPerson]=useState<typeof people[number]|null>(null),[profileTab,setProfileTab]=useState("Publicaciones"),[toast,setToast]=useState(""),[announcements,setAnnouncements]=useState([{id:1,title:"Bienvenidos a Jabalí Hunters Social",body:"Este espacio reúne los avisos institucionales y las comunicaciones oficiales de la Peña. Consulta aquí las novedades importantes.",date:"8 dic 2026",important:true}]),[announcementOpen,setAnnouncementOpen]=useState(false),[announcementTitle,setAnnouncementTitle]=useState(""),[announcementBody,setAnnouncementBody]=useState("");
const say=(s:string)=>{setToast(s);window.setTimeout(()=>setToast(""),2600)};
const go=(p:Page)=>{setPage(p);setGroup(null);setArticle(null);setVideo(null);setSelectedPerson(null);setPanel(null);setQuery("");setMenu(false)};
const toggle=(arr:number[],setter:(v:number[])=>void,id:number)=>setter(arr.includes(id)?arr.filter(x=>x!==id):[...arr,id]);
const openMemberProfile=(name:string)=>{const person=people.find(p=>p.name===name);if(person){setPage("Comunidad");setSelectedPerson(person);setGroup(null);setArticle(null);setVideo(null);setPanel(null);setQuery("");setMenu(false);window.scrollTo({top:0,behavior:"smooth"});}};
const fp=useMemo(()=>people.filter(p=>`${p.name} ${p.town} ${p.interests}`.toLowerCase().includes(query.toLowerCase())),[query]);
const fg=useMemo(()=>groups.filter(g=>`${g.title} ${g.desc} ${g.kind}`.toLowerCase().includes(query.toLowerCase())),[query]);
const fa=useMemo(()=>articles.filter(a=>`${a.title} ${a.kind} ${a.excerpt}`.toLowerCase().includes(query.toLowerCase())),[query]);
const currentTitle=selectedPerson?.name??(group?groups.find(g=>g.id===group)?.title:article?"Artículo":video?"JH TV":page);
return <div className="app-shell">
<aside className={`sidebar ${menu?"sidebar-open":""}`}>
<div className="brand"><div className="brand-mark">JH</div><div><strong>JABALÍ HUNTERS</strong><span>SOCIAL</span></div><button className="icon-button mobile-close" onClick={()=>setMenu(false)} aria-label="Cerrar menú"><X size={19}/></button></div>
<div className="sidebar-label">MENÚ PRINCIPAL</div><nav className="main-nav">{nav.map(({label,icon:Icon})=><button key={label} className={`nav-link ${page===label&&!group&&!article&&!video?"active":""}`} onClick={()=>go(label)}><Icon size={19}/><span>{label}</span></button>)}</nav>
<div className="sidebar-label groups-label">GRUPOS DESTACADOS <button aria-label="Ver grupos" onClick={()=>go("Grupos")}><Plus size={15}/></button></div>{groups.slice(0,3).map((g,i)=><button className="space-link" key={g.id} onClick={()=>{go("Grupos");setGroup(g.id)}}><span className={`space-dot ${["amber","green","blue"][i]}`}/>{g.title}</button>)}
<div className="sidebar-bottom"><div className="membership-card"><ShieldCheck size={18}/><div><strong>Comunidad JH</strong><span>Un punto de encuentro</span></div></div><button className="profile-mini" onClick={()=>go("Mi perfil")}><div className="avatar avatar-user">JP</div><div className="profile-mini-copy"><strong>Javier Pérez</strong><span>Perfil de demostración</span></div><Settings size={17}/></button></div>
</aside>
{menu&&<button className="mobile-scrim" onClick={()=>setMenu(false)} aria-label="Cerrar menú"/>}
<main className="main-area"><header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu-button" onClick={()=>setMenu(true)} aria-label="Abrir menú"><Menu size={21}/></button><div className="breadcrumb">Jabalí Hunters <span>/</span> <strong>{currentTitle}</strong></div></div><div className="topbar-actions"><label className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar en la sección..." aria-label="Buscar"/></label><button className="icon-button" aria-label="Mensajes" onClick={()=>setPanel(panel==="messages"?null:"messages")}><Mail size={19}/><i className="toolbar-badge">2</i></button><button className="icon-button notification-button" aria-label="Notificaciones" onClick={()=>setPanel(panel==="notifications"?null:"notifications")}><Bell size={19}/><i/></button><button className="top-avatar" onClick={()=>go("Mi perfil")} aria-label="Mi perfil">JP</button></div></header>
{panel&&<div className="top-popover"><div className="popover-head"><strong>{panel==="notifications"?"Notificaciones":"Mensajes"}</strong><button className="icon-button" onClick={()=>setPanel(null)} aria-label="Cerrar"><X size={17}/></button></div>{panel==="notifications"?<><div className="notice-category">ACTIVIDAD SOCIAL</div><Notice icon={<ThumbsUp size={16}/>} title="A Marta Ruiz le gusta tu publicación" detail="Hace 12 minutos · Reacciones"/><Notice icon={<Users size={16}/>} title="Te han invitado a Fotografía y naturaleza" detail="Ayer · Grupos"/><div className="notice-category">AVISOS DE LA PEÑA Y MEMBRESÍA</div><Notice icon={<ShieldCheck size={16}/>} title="Comunicado de la Peña" detail="Información oficial · Importante"/></>:<><Notice initials="MR" title="Marta Ruiz" detail="¡Qué buena fotografía!"/><Notice initials="SL" title="Sergio López" detail="Nos vemos en la próxima salida"/><button className="text-link" onClick={()=>say("La mensajería estará disponible al conectar las cuentas.")}>Abrir bandeja de mensajes</button></>}<div className="demo-caption">Datos ficticios · Vista de demostración</div></div>}
<div className="page-content"><div className="demo-notice"><span className="demo-dot"/> VISTA DE DEMOSTRACIÓN <span>·</span> Contenido y perfiles ficticios</div>
<section className="welcome-row"><div><p className="eyebrow">{group?"ESPACIO DE LA COMUNIDAD":article?"BLOG JABALÍ HUNTERS":video?"CONTENIDO AUDIOVISUAL":"EL PUNTO DE ENCUENTRO"}</p><h1>{page==="Inicio"&&!group?"La comunidad, en marcha.":currentTitle}</h1><p className="welcome-subtitle">{group?groups.find(g=>g.id===group)?.desc:article?articles.find(a=>a.id===article)?.excerpt:video?videos.find(v=>v.id===video)?.desc:"Comparte experiencias, descubre historias y conecta con otros apasionados del campo."}</p></div>{page==="Inicio"&&<button className="primary-button" onClick={()=>setComposerOpen(true)}><Plus size={18}/> Crear publicación</button>}</section>
{page==="Inicio"&&<><section className="hero-card"><div className="hero-copy"><span className="hero-kicker">PEÑA JABALÍ HUNTERS</span><h2>Unidos por el campo.<br/><em>Conectados por la pasión.</em></h2><p>Un espacio para compartir jornadas, conocimientos, fotografías y buenos momentos.</p><button className="hero-link" onClick={()=>go("Comunidad")}>Descubrir la comunidad →</button></div><div className="hero-stats"><div><strong>01</strong><span>Una comunidad</span></div><div><strong>100%</strong><span>Pasión por el campo</span></div></div></section><div className="content-grid"><section><Heading eyebrow="LO QUE SE MUEVE" title={group?"Publicaciones del grupo":"Últimas publicaciones"}/><Composer open={composerOpen} setOpen={setComposerOpen} onPublish={(text,topic)=>{const nextId=Math.max(0,...feedPosts.map(p=>p.id))+1;setFeedPosts(v=>[{id:nextId,name:"Javier Pérez",initials:"JP",topic,time:"Ahora",text,tags:[topic],image:"",alt:"",likes:0,comments:0},...v]);say("Tu publicación de prueba se ha añadido al inicio.");}}/>{feedPosts.filter(p=>!hiddenPosts.includes(p.id)&&`${p.name} ${p.text} ${p.topic}`.toLowerCase().includes(query.toLowerCase())).map(p=><Post key={p.id} post={p} liked={liked.includes(p.id)} saved={saved.includes(p.id)} following={following.includes(p.name)} like={()=>toggle(liked,setLiked,p.id)} save={()=>toggle(saved,setSaved,p.id)} onOpenProfile={()=>openMemberProfile(p.name)} onHide={()=>{setHiddenPosts(v=>[...v,p.id]);say("La publicación se ha ocultado de tu muro en esta vista.")}} onUnfollow={()=>{setFollowing(v=>v.filter(x=>x!==p.name));say(`Has dejado de seguir a ${p.name}.`)}} onReport={()=>say("El sistema de denuncias quedará pendiente de conexión con el servidor.")} onPending={(action)=>say(`${action}: estará disponible al conectar las cuentas.`)}/>)}</section><aside className="right-column"><CommunityCard onPeople={()=>go("Comunidad")} onConversations={()=>{setPage("Grupos");setGroup(3);setSelectedPerson(null);setPanel(null)}} onExplore={()=>go("Comunidad")}/><section className="side-card official-card"><button className="official-card-button" onClick={()=>go("Comunicados")}><div className="side-card-heading"><h3>Comunicado de la Peña</h3>{announcements.some(a=>a.important)&&<span className="priority-tag">Importante</span>}</div><p className="side-intro">{announcements[0]?.title??"Avisos institucionales y comunicaciones oficiales"}</p><small className="official-date">{announcements[0]?.date??"Sin comunicados" } · Ver comunicados →</small></button></section></aside></div></>}
{page==="Comunidad"&&selectedPerson?<section className="profile-page member-profile"><button className="back-link" onClick={()=>setSelectedPerson(null)}>← Volver a la comunidad</button><div className="profile-cover"><span>PERFIL PÚBLICO · SOCIO DE EJEMPLO</span></div><div className="profile-header"><div className="avatar avatar-profile">{selectedPerson.initials}</div><div className="profile-identity"><h2>{selectedPerson.name}</h2><p>{selectedPerson.town}</p><span>{selectedPerson.interests}</span></div><button className={`outline-button edit-profile ${following.includes(selectedPerson.name)?"button-selected":""}`} onClick={()=>setFollowing(v=>v.includes(selectedPerson.name)?v.filter(x=>x!==selectedPerson.name):[...v,selectedPerson.name])}>{following.includes(selectedPerson.name)?<><Check size={15}/> Siguiendo</>:<><Plus size={15}/> Seguir</>}</button></div><div className="info-card"><h3>Información del miembro</h3><InfoLine label="Localidad" value={selectedPerson.town}/><InfoLine label="Intereses" value={selectedPerson.interests}/><InfoLine label="Estado" value="Socio de ejemplo"/></div></section>:page==="Comunidad"&&<section className="section-panel"><Heading eyebrow="PERSONAS DE LA COMUNIDAD" title="Conoce a otros miembros"/><div className="people-grid">{fp.map(p=><article className="person-card" key={p.name}><button className="member-profile-link" onClick={()=>setSelectedPerson(p)} aria-label={`Ver perfil de ${p.name}`}><div className="avatar avatar-large">{p.initials}</div><span className="member-tag"><ShieldCheck size={13}/> Socio de ejemplo</span><h3>{p.name}</h3></button><p className="person-town">{p.town}</p><p className="person-interests">{p.interests}</p><button className={`outline-button ${following.includes(p.name)?"button-selected":""}`} onClick={()=>setFollowing(v=>v.includes(p.name)?v.filter(x=>x!==p.name):[...v,p.name])}>{following.includes(p.name)?<><Check size={15}/> Siguiendo</>:<><Plus size={15}/> Seguir</>}</button></article>)}</div>{!fp.length&&<Empty text="No hay perfiles que coincidan con tu búsqueda."/>}</section>}
{page==="Grupos"&&<section className="section-panel">{group?<><button className="back-link" onClick={()=>setGroup(null)}>← Volver a grupos</button><div className="group-detail-hero"><img src={groups.find(g=>g.id===group)!.image} alt=""/><div><span className="category-tag">{groups.find(g=>g.id===group)!.kind}</span><h2>{groups.find(g=>g.id===group)!.title}</h2><p>{groups.find(g=>g.id===group)!.desc}</p><span className="group-members"><Users size={16}/> {groups.find(g=>g.id===group)!.members} miembros de ejemplo</span><button className="primary-button" onClick={()=>toggle(joined,setJoined,group)}>{joined.includes(group)?<><Check size={16}/> Unido al grupo</>:<><Plus size={16}/> Unirme al grupo</>}</button></div></div><div className="editorial-note"><ShieldCheck size={18}/><p><strong>Grupo oficial de demostración.</strong><br/>La creación y administración de grupos corresponde a la Peña. La participación respeta los permisos y la privacidad del grupo.</p></div><h3 className="subsection-title">Actividad reciente</h3><p className="demo-activity">Álvaro Martín · Bienvenidos al espacio. Compartiremos experiencias y novedades relacionadas con esta temática.</p></>:<><Heading eyebrow="ESPACIOS DE PARTICIPACIÓN" title="Grupos de la comunidad"/><div className="groups-grid">{fg.map(g=><article className="group-card" key={g.id}><img src={g.image} alt=""/><div className="group-card-body"><span className="category-tag">{g.kind}</span><h3>{g.title}</h3><p>{g.desc}</p><div className="group-card-foot"><span><Users size={15}/> {g.members} miembros</span><button className="text-link" onClick={()=>setGroup(g.id)}>Ver grupo <ChevronRight size={15}/></button></div></div></article>)}</div>{!fg.length&&<Empty text="No hay grupos que coincidan con tu búsqueda."/>}</>}</section>}
{page==="JH TV"&&<section className="section-panel">{video?<><button className="back-link" onClick={()=>setVideo(null)}>← Volver a JH TV</button><div className="video-detail"><div className="video-detail-frame"><img src={videos.find(v=>v.id===video)!.image} alt=""/><button className="play-overlay large" onClick={()=>say("El reproductor se conectará cuando se elija la plataforma de vídeo.")}><Play size={30} fill="currentColor"/></button></div><span className="category-tag">{videos.find(v=>v.id===video)!.kind}</span><h2>{videos.find(v=>v.id===video)!.title}</h2><p>{videos.find(v=>v.id===video)!.desc}</p><div className="editorial-note"><Video size={18}/><p>Maqueta de reproductor. La plataforma audiovisual se elegirá antes de activar la reproducción real.</p></div></div></>:<><Heading eyebrow="CANAL AUDIOVISUAL" title="Historias que se viven en el campo"/><div className="video-grid">{videos.map(v=><button className="video-card" key={v.id} onClick={()=>setVideo(v.id)}><div className="video-thumb"><img src={v.image} alt=""/><span className="play-overlay"><Play size={22} fill="currentColor"/></span><span className="duration">{v.duration}</span></div><div className="video-copy"><span className="category-tag">{v.kind}</span><h3>{v.title}</h3><p>{v.desc}</p></div></button>)}</div><div className="editorial-note"><ShieldCheck size={18}/><p><strong>Contenido revisado por la Peña.</strong><br/>Los vídeos enviados por los socios pasarán por revisión antes de su publicación.</p></div></>}</section>}
{page==="Comunicados"&&<section className="section-panel"><Heading eyebrow="COMUNICACIÓN OFICIAL" title="Comunicados de la Peña"/><p className="section-description">Avisos institucionales y comunicaciones oficiales, separados de las publicaciones sociales de los socios.</p><div className="editorial-note"><ShieldCheck size={18}/><p>En la versión real, solo los administradores y responsables autorizados podrán publicar y fijar comunicados. Los controles de esta maqueta son demostrativos y todavía no aplican permisos de servidor.</p></div><div className="announcement-admin"><button className="primary-button" onClick={()=>setAnnouncementOpen(v=>!v)}><Plus size={16}/> {announcementOpen?"Cerrar editor":"Nuevo comunicado"}</button></div>{announcementOpen&&<form className="announcement-form" onSubmit={e=>{e.preventDefault();if(!announcementTitle.trim()||!announcementBody.trim())return;setAnnouncements(v=>[{id:Math.max(0,...v.map(a=>a.id))+1,title:announcementTitle.trim(),body:announcementBody.trim(),date:"Ahora",important:false},...v]);setAnnouncementTitle("");setAnnouncementBody("");setAnnouncementOpen(false);say("Comunicado de demostración publicado.");}}><label>Título del comunicado</label><input value={announcementTitle} onChange={e=>setAnnouncementTitle(e.target.value)} placeholder="Título"/><label>Contenido</label><textarea rows={4} value={announcementBody} onChange={e=>setAnnouncementBody(e.target.value)} placeholder="Escribe el aviso oficial..."/><button className="primary-button" type="submit" disabled={!announcementTitle.trim()||!announcementBody.trim()}>Publicar comunicado</button></form>}<div className="announcements-list">{announcements.map(a=><article className="announcement-card" key={a.id}><div className="side-card-heading"><span className="category-tag">Comunicado oficial</span>{a.important&&<span className="priority-tag">Importante</span>}</div><h3>{a.title}</h3><p>{a.body}</p><div className="announcement-card-foot"><small>{a.date}</small><button className="text-link" onClick={()=>setAnnouncements(v=>v.map(item=>item.id===a.id?{...item,important:!item.important}:item))}>{a.important?"Quitar destacado":"Fijar como importante"}</button></div></article>)}</div></section>}{page==="Blog"&&<section className="section-panel">{article?<><button className="back-link" onClick={()=>setArticle(null)}>← Volver al blog</button><article className="article-detail"><img className="article-hero-image" src={articles.find(a=>a.id===article)!.image} alt=""/><span className="category-tag">{articles.find(a=>a.id===article)!.kind}</span><h2>{articles.find(a=>a.id===article)!.title}</h2><p className="article-meta">{articles.find(a=>a.id===article)!.date} · Lectura de ejemplo</p><p className="article-body">{articles.find(a=>a.id===article)!.body}</p><div className="editorial-note"><ShieldCheck size={18}/><p>Artículo de demostración. La publicación editorial real estará reservada a los perfiles autorizados.</p></div></article></>:<><Heading eyebrow="ACTUALIDAD Y CONOCIMIENTO" title="Blog Jabalí Hunters"/><div className="articles-grid">{fa.map(a=><article className="article-card" key={a.id}><img src={a.image} alt=""/><div className="article-copy"><span className="category-tag">{a.kind}</span><h3>{a.title}</h3><p>{a.excerpt}</p><div className="article-meta">{a.date}</div><button className="text-link" onClick={()=>setArticle(a.id)}>Leer artículo <ChevronRight size={15}/></button></div></article>)}</div><div className="editorial-note"><ShieldCheck size={18}/><p><strong>Un espacio editorial.</strong><br/>Los artículos oficiales son publicados por editores y administración principal. Las propuestas de socios pasan por revisión.</p></div></>}</section>}
{page==="Mi perfil"&&<section className="profile-page"><div className="profile-cover"><span>PERFIL DE DEMOSTRACIÓN</span></div><div className="profile-header"><div className="avatar avatar-profile">JP</div><div className="profile-identity"><h2>Javier Pérez</h2><p>Almansa · Castilla-La Mancha</p><span>Apasionado del campo y la naturaleza</span></div><button className="outline-button edit-profile" onClick={()=>say("La edición del perfil se habilitará al conectar las cuentas.")}><Settings size={15}/> Editar perfil</button></div><div className="profile-stats"><div><strong>12</strong><span>Publicaciones</span></div><div><strong>86</strong><span>Seguidores</span></div><div><strong>54</strong><span>Siguiendo</span></div></div><div className="profile-tabs">{["Publicaciones","Galería","Información","Configuración"].map(t=><button key={t} className={profileTab===t?"profile-tab active":"profile-tab"} onClick={()=>setProfileTab(t)}>{t==="Galería"&&<Image size={15}/>} {t}</button>)}</div>{profileTab==="Publicaciones"&&feedPosts.slice(0,2).map(p=><Post key={p.id} post={p} liked={liked.includes(p.id)} saved={saved.includes(p.id)} like={()=>toggle(liked,setLiked,p.id)} save={()=>toggle(saved,setSaved,p.id)}/>)}{profileTab==="Galería"&&<div className="gallery-grid">{gallery.map((src,i)=><img key={src} src={src} alt={`Fotografía de ejemplo ${i+1}`}/>)}</div>}{profileTab==="Información"&&<div className="info-card"><h3>Sobre mí</h3><p>Me gusta compartir experiencias, aprender de otros aficionados y disfrutar del entorno natural con respeto.</p><InfoLine label="Localidad" value="Almansa, Castilla-La Mancha"/><InfoLine label="Intereses" value="Caza menor · Naturaleza · Fotografía"/><InfoLine label="En la comunidad desde" value="Septiembre de 2026"/></div>}{profileTab==="Configuración"&&<div className="info-card activity-settings"><h3>Configuración</h3><p>Controla tu experiencia y las publicaciones que aparecen en tu muro.</p><button className="activity-link" onClick={()=>setProfileTab("Registro de actividad")}><span><strong>Registro de actividad</strong><small>Revisa las publicaciones que has ocultado y decide si quieres recuperarlas.</small></span><b>→</b></button></div>}{profileTab==="Registro de actividad"&&<div className="info-card hidden-posts-card"><div className="activity-title"><div><h3>Publicaciones ocultas</h3><p>Estas publicaciones solo están ocultas de tu muro. No se han eliminado.</p></div><span>{hiddenPosts.length}</span></div>{hiddenPosts.length===0?<Empty text="No tienes publicaciones ocultas."/>:hiddenPosts.map(id=>{const hiddenPost=feedPosts.find(p=>p.id===id);return hiddenPost?<div className="hidden-post-row" key={id}><div><strong>{hiddenPost.name}</strong><p>{hiddenPost.text}</p><small>{hiddenPost.topic} · {hiddenPost.time}</small></div><button className="outline-button" onClick={()=>{setHiddenPosts(v=>v.filter(x=>x!==id));say("La publicación vuelve a aparecer en tu muro.")}}>Mostrar en el muro</button></div>:null})}</div>}</section>}
<footer className="page-footer">JABALÍ HUNTERS SOCIAL <span>·</span> Una comunidad para compartir la pasión por el campo.</footer></div></main>{toast&&<div className="toast-message">{toast}</div>}</div>;
}
function Heading({eyebrow,title}:{eyebrow:string;title:string}){return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div></div>}
function Notice({icon,initials,title,detail}:{icon?:ReactNode;initials?:string;title:string;detail:string}){return <div className="notice-item">{initials?<div className="avatar">{initials}</div>:<span className="notice-icon">{icon}</span>}<div><strong>{title}</strong><small>{detail}</small></div></div>}
function Composer({open,setOpen,onPublish}:{open:boolean;setOpen:(open:boolean)=>void;onPublish:(text:string,topic:string)=>void}){const [text,setText]=useState(""),[topic,setTopic]=useState("Comunidad");const submit=(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();const value=text.trim();if(!value)return;onPublish(value,topic);setText("");setOpen(false)};return <div className="composer"><div className="avatar avatar-user">JP</div><div className="composer-main">{!open?<button className="composer-prompt" onClick={()=>setOpen(true)}>¿Qué quieres compartir con la comunidad?</button>:<form className="composer-form" onSubmit={submit}><textarea autoFocus value={text} onChange={e=>setText(e.target.value)} placeholder="Escribe tu publicación de prueba..." aria-label="Texto de la publicación" rows={4}/><div className="composer-form-footer"><select value={topic} onChange={e=>setTopic(e.target.value)} aria-label="Categoría"><option>Comunidad</option><option>Caza menor</option><option>Caza mayor</option><option>Naturaleza</option><option>Fotografía</option><option>Perros de caza</option></select><div><button type="button" className="composer-cancel" onClick={()=>{setOpen(false);setText("")}}>Cancelar</button><button type="submit" className="composer-submit" disabled={!text.trim()}>Publicar</button></div></div><small>Publicación de demostración: solo se guarda temporalmente en esta sesión.</small></form>}<div className="composer-footer"><div className="composer-tools"><span><Camera size={17}/> Foto</span><span><Play size={17}/> Vídeo</span></div><span className="privacy-chip">Público</span></div></div></div>}
type ThreadReply = { name: string; initials: string; text: string; replyTo: string; replies: ThreadReply[] };
type ThreadComment = { name: string; initials: string; text: string; replies: ThreadReply[] };

function Post({post,liked,saved,following,like,save,onOpenProfile,onHide,onUnfollow,onReport,onPending}:{post:typeof posts[number];liked:boolean;saved:boolean;following?:boolean;like:()=>void;save:()=>void;onOpenProfile?:()=>void;onHide?:()=>void;onUnfollow?:()=>void;onReport?:()=>void;onPending?:(action:string)=>void}) {
  const [optionsOpen,setOptionsOpen]=useState(false);
  const [commentsOpen,setCommentsOpen]=useState(false);
  const [draftComment,setDraftComment]=useState("");
  const [draftReply,setDraftReply]=useState("");
  const [replyingTo,setReplyingTo]=useState<{commentIndex:number;replyIndex:number|null}|null>(null);
  const [likedCommentItems,setLikedCommentItems]=useState<string[]>([]);
  const [localComments,setLocalComments]=useState<ThreadComment[]>(post.id<=3?[
    {name:"Marta Ruiz",initials:"MR",text:"¡Qué buen momento de campo! Gracias por compartirlo.",replies:[]},
    {name:"Sergio López",initials:"SL",text:"Una jornada así siempre merece la pena.",replies:[]}
  ]:[]);
  const ownPost=post.name==="Javier Pérez";
  const pending=(action:string)=>onPending?.(action);
  const copyLink=()=>{
    const url=`${window.location.origin}${window.location.pathname}#publicacion-${post.id}`;
    if(navigator.clipboard?.writeText){
      navigator.clipboard.writeText(url).then(()=>pending("Enlace copiado")).catch(()=>pending("No se pudo copiar el enlace"));
    } else pending("Este navegador no permite copiar el enlace automáticamente");
    setOptionsOpen(false);
  };
  const commentCount=localComments.reduce((total,comment)=>total+1+comment.replies.length+comment.replies.reduce((nestedTotal,reply)=>nestedTotal+reply.replies.length,0),0);
  const toggleCommentLike=(key:string)=>setLikedCommentItems(v=>v.includes(key)?v.filter(k=>k!==key):[...v,key]);
  const submitReply=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const value=draftReply.trim();
    if(!value||!replyingTo)return;
    setLocalComments(items=>items.map((item,index)=>{
      if(index!==replyingTo.commentIndex)return item;
      if(replyingTo.replyIndex===null){
        return {...item,replies:[...item.replies,{name:"Javier Pérez",initials:"JP",text:value,replyTo:item.name,replies:[]}]};
      }
      return {...item,replies:item.replies.map((parent,index2)=>index2===replyingTo.replyIndex
        ? {...parent,replies:[...parent.replies,{name:"Javier Pérez",initials:"JP",text:value,replyTo:parent.name,replies:[]}]}
        : parent)};
    }));
    setDraftReply("");
    setReplyingTo(null);
  };
  return (
    <article className="post-card" id={`publicacion-${post.id}`}>
      <div className="post-header">
        <button className="post-profile-link" onClick={onOpenProfile} aria-label={`Ver perfil de ${post.name}`}>
          <div className="avatar">{post.initials}</div>
        </button>
        <div className="post-author">
          <button className="post-author-link" onClick={onOpenProfile}>{post.name}</button>
          <span>{post.topic} · {post.time}</span>
        </div>
        <div className="post-menu-wrap">
          <button className={`icon-button post-more ${optionsOpen?"toolbar-active":""}`} aria-label="Más opciones de la publicación" aria-expanded={optionsOpen} onClick={()=>setOptionsOpen(v=>!v)}>
            <MoreHorizontal size={21}/>
          </button>
          {optionsOpen&&<>
            <button className="post-menu-dismiss" aria-label="Cerrar opciones" onClick={()=>setOptionsOpen(false)}/>
            <div className="post-options-menu" role="menu">
              {ownPost?<>
                <button role="menuitem" onClick={()=>{pending("Editar publicación");setOptionsOpen(false)}}>Editar publicación</button>
                <button role="menuitem" className="menu-danger" onClick={()=>{if(window.confirm("¿Quieres eliminar esta publicación?"))pending("Eliminar publicación");setOptionsOpen(false)}}>Eliminar publicación</button>
                <button role="menuitem" onClick={()=>{pending("Cambiar privacidad");setOptionsOpen(false)}}>Cambiar privacidad</button>
              </>:<>
                <button role="menuitem" onClick={()=>{save();setOptionsOpen(false)}}>{saved?"Quitar de guardados":"Guardar publicación"}</button>
                <button role="menuitem" onClick={copyLink}>Copiar enlace</button>
                {following&&<button role="menuitem" onClick={()=>{onUnfollow?.();setOptionsOpen(false)}}>Dejar de seguir a {post.name}</button>}
                <button role="menuitem" onClick={()=>{onHide?.();setOptionsOpen(false)}}>Ocultar publicación</button>
                <button role="menuitem" className="menu-danger" onClick={()=>{if(window.confirm("¿Quieres enviar esta publicación para revisión?"))onReport?.();setOptionsOpen(false)}}>Denunciar publicación</button>
              </>}
            </div>
          </>}
        </div>
      </div>
      <p className="post-text">{post.text}</p>
      <div className="post-tags">{post.tags.map(t=><span key={t}>#{t.replaceAll(" ","")}</span>)}</div>
      <img className="post-image" src={post.image} alt={post.alt}/>
      <div className="post-summary"><span>{post.likes+(liked?1:0)} me gusta</span><span>{commentCount} {commentCount===1?"comentario":"comentarios"}</span></div>
      <div className="post-actions">
        <button className={liked?"action-active":""} onClick={like}><ThumbsUp size={17}/> Me gusta</button>
        <button onClick={()=>setCommentsOpen(v=>!v)} aria-expanded={commentsOpen}><MessageCircle size={17}/> {commentsOpen?"Ocultar comentarios":"Comentar"}</button>
        <button className={saved?"action-active":""} onClick={save}><Bookmark size={17}/> {saved?"Guardado":"Guardar"}</button>
      </div>
      {commentsOpen&&<section className="post-comments" aria-label="Comentarios de la publicación">
        <div className="comments-heading">Comentarios <span>Vista de demostración</span></div>
        {localComments.map((comment,commentIndex)=>(
          <div className="comment-thread" key={`comment-${commentIndex}`}>
            <div className="comment-item">
              <div className="avatar comment-avatar">{comment.initials}</div>
              <div className="comment-bubble">
                <strong>{comment.name}</strong>
                <p>{comment.text}</p>
                <div className="comment-tools">
                  <button onClick={()=>{setReplyingTo(replyingTo?.commentIndex===commentIndex&&replyingTo.replyIndex===null?null:{commentIndex,replyIndex:null});setDraftReply("");}}>Responder</button>
                  <button className={likedCommentItems.includes(`c-${commentIndex}`)?"comment-like-active":""} onClick={()=>toggleCommentLike(`c-${commentIndex}`)}>{likedCommentItems.includes(`c-${commentIndex}`)?"Te gusta":"Me gusta"}</button>
                </div>
              </div>
            </div>
            {comment.replies.map((reply,replyIndex)=>(
              <div className="reply-thread" key={`reply-${commentIndex}-${replyIndex}`}>
                <div className="comment-item comment-reply">
                  <div className="avatar comment-avatar">{reply.initials}</div>
                  <div className="comment-bubble">
                    <strong>{reply.name}</strong>
                    <p className="reply-target">En respuesta a <b>@{reply.replyTo}</b></p>
                    <p>{reply.text}</p>
                    <div className="comment-tools">
                      <button onClick={()=>{setReplyingTo(replyingTo?.commentIndex===commentIndex&&replyingTo.replyIndex===replyIndex?null:{commentIndex,replyIndex});setDraftReply("");}}>Responder</button>
                      <button className={likedCommentItems.includes(`r-${commentIndex}-${replyIndex}`)?"comment-like-active":""} onClick={()=>toggleCommentLike(`r-${commentIndex}-${replyIndex}`)}>{likedCommentItems.includes(`r-${commentIndex}-${replyIndex}`)?"Te gusta":"Me gusta"}</button>
                    </div>
                  </div>
                </div>
                {reply.replies.map((nested,nestedIndex)=>(
                  <div className="comment-item comment-reply comment-reply-level3" key={`nested-${commentIndex}-${replyIndex}-${nestedIndex}`}>
                    <div className="avatar comment-avatar">{nested.initials}</div>
                    <div className="comment-bubble">
                      <strong>{nested.name}</strong>
                      <p className="reply-target">En respuesta a <b>@{nested.replyTo}</b></p>
                      <p>{nested.text}</p>
                      <div className="comment-tools">
                        <button className={likedCommentItems.includes(`n-${commentIndex}-${replyIndex}-${nestedIndex}`)?"comment-like-active":""} onClick={()=>toggleCommentLike(`n-${commentIndex}-${replyIndex}-${nestedIndex}`)}>{likedCommentItems.includes(`n-${commentIndex}-${replyIndex}-${nestedIndex}`)?"Te gusta":"Me gusta"}</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
            {replyingTo?.commentIndex===commentIndex&&<form className="reply-composer" onSubmit={submitReply}>
              <div className="reply-target-label">Respondiendo a <b>@{replyingTo.replyIndex===null?comment.name:comment.replies[replyingTo.replyIndex]?.name}</b></div>
              <input value={draftReply} onChange={e=>setDraftReply(e.target.value)} placeholder="Escribe tu respuesta..." aria-label="Escribe tu respuesta"/>
              <button type="submit" disabled={!draftReply.trim()}>Enviar</button>
            </form>}
          </div>
        ))}
        <form className="comment-composer" onSubmit={e=>{e.preventDefault();const value=draftComment.trim();if(!value)return;setLocalComments(v=>[...v,{name:"Javier Pérez",initials:"JP",text:value,replies:[]}]);setDraftComment("");}}>
          <div className="avatar avatar-user comment-avatar">JP</div>
          <div className="comment-input-wrap">
            <input value={draftComment} onChange={e=>setDraftComment(e.target.value)} placeholder="Escribe un comentario..." aria-label="Escribe un comentario"/>
            <button type="submit" disabled={!draftComment.trim()}>Publicar</button>
          </div>
        </form>
        <p className="comments-demo-note">Los comentarios añadidos aquí son temporales y solo visibles en esta demostración.</p>
      </section>}
    </article>
  );
}

function CommunityCard({onPeople,onConversations,onExplore}:{onPeople:()=>void;onConversations:()=>void;onExplore:()=>void}){return <section className="side-card"><div className="side-card-heading"><h3>Tu comunidad</h3><span className="live-dot"/></div><p className="side-intro">Un espacio compartido para aprender, participar y disfrutar.</p><button className="community-stat community-stat-button" onClick={onPeople}><div className="stat-icon"><Users size={18}/></div><div><strong>Personas</strong><span>Directorio de miembros y perfiles</span></div><ChevronRight size={16}/></button><button className="community-stat community-stat-button" onClick={onConversations}><div className="stat-icon"><MessageCircle size={18}/></div><div><strong>Conversaciones</strong><span>Conversaciones generales del grupo</span></div><ChevronRight size={16}/></button><button className="outline-button" onClick={onExplore}>Explorar comunidad →</button></section>}
function InfoLine({label,value}:{label:string;value:string}){return <div className="info-line"><span>{label}</span><strong>{value}</strong></div>}

function Empty({text}:{text:string}){return <div className="empty-state"><Search size={22}/><p>{text}</p></div>}
