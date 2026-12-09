"use strict";

const modulos = [
  { titulo: "Introducción a las Bases de Datos para Aplicaciones Móviles", resumen: "Conceptos y diseño específico para móvil", lab: "tipos",
    temas: [
      { t: "Conceptos fundamentales de bases de datos y su relevancia",
        q: "Una base de datos es un almacén organizado de información que permite guardar, consultar, modificar y borrar datos de forma segura y eficiente. Sus piezas básicas son las tablas (o colecciones), los registros, los campos, las claves y las relaciones. Existen modelos relacionales (SQL, como SQLite y PostgreSQL), documentales (como Firestore y MongoDB), clave-valor, de series de tiempo, de grafos y vectoriales.",
        p: "Sin datos persistentes una app olvida todo al cerrarse. Perfiles, carritos, mensajes, historiales médicos y progreso de juegos dependen de una base de datos bien elegida. Además, los datos son el activo más valioso de una aplicación y su pérdida o filtración afecta al negocio y a las personas.",
        f: "Desde 2027 las apps combinan datos tradicionales con bases vectoriales que almacenan representaciones de texto, imágenes y audio para búsquedas semánticas y asistentes de IA que funcionan en el propio dispositivo. Saber elegir el tipo de base según el problema será una competencia central.",
        c: "-- Tabla básica\nCREATE TABLE usuario (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  nombre TEXT NOT NULL,\n  correo TEXT UNIQUE\n);" },
      { t: "Diferencias y consideraciones del diseño para móvil",
        q: "En móvil la base de datos vive en un dispositivo con batería limitada, poco almacenamiento, conexión intermitente y un sistema operativo que puede cerrar la app en cualquier momento. Por eso se diseña con enfoque offline primero: la app trabaja con una copia local y sincroniza con la nube cuando hay red. Se usan motores embebidos ligeros como SQLite, Room (Android), Core Data o SwiftData (iOS), Realm y Drift (Flutter).",
        p: "Una app que depende siempre de internet falla en ascensores, zonas rurales o planes de datos agotados. Diseñar pensando en el móvil reduce el consumo de energía, evita pérdida de datos y mejora la experiencia percibida.",
        f: "Crece el uso de bases locales con cifrado por defecto, sincronización entre móvil, reloj y vehículo, y resolución automática de conflictos con estructuras de datos pensadas para trabajo colaborativo sin conexión.",
        c: "// Room (Kotlin)\n@Entity data class Nota(\n  @PrimaryKey(autoGenerate = true) val id: Int = 0,\n  val texto: String\n)\n@Dao interface NotaDao {\n  @Query(\"SELECT * FROM Nota\") fun todas(): List<Nota>\n}" }
    ] },
  { titulo: "Modelado de Datos para Aplicaciones Móviles", resumen: "Tablas, relaciones y normalización", lab: "normaliza",
    temas: [
      { t: "Diseño de tablas y relaciones",
        q: "Modelar es traducir las necesidades de la app en tablas, campos y relaciones. Se identifican entidades (usuario, pedido, producto), se define una clave primaria para cada una y se conectan con claves foráneas. Las relaciones pueden ser uno a uno, uno a muchos o muchos a muchos (esta última requiere una tabla intermedia). El diagrama entidad-relación es la herramienta para planearlo.",
        p: "Un mal modelo obliga a reescribir código y migrar datos cuando la app ya tiene usuarios. Un buen modelo permite agregar funciones sin romper lo existente y evita duplicados e inconsistencias.",
        f: "Los asistentes de IA ya generan diagramas y esquemas a partir de descripciones, pero la persona que diseña debe validar las reglas del negocio. Se consolida el modelado pensado para sincronización, con identificadores únicos globales (UUID) y marcas de tiempo de modificación.",
        c: "CREATE TABLE pedido (\n  id TEXT PRIMARY KEY,\n  usuario_id INTEGER NOT NULL,\n  total REAL,\n  FOREIGN KEY (usuario_id) REFERENCES usuario(id)\n);" },
      { t: "Normalización y optimización del esquema",
        q: "La normalización organiza los datos para eliminar repetición. La primera forma normal exige valores atómicos, la segunda elimina dependencias parciales de la clave y la tercera elimina dependencias entre campos que no son clave. En móvil se aplica con criterio: a veces se desnormaliza una pequeña parte para evitar uniones costosas y leer más rápido.",
        p: "Datos repetidos ocupan espacio y generan errores: si cambias el nombre de un cliente en un sitio pero no en otro, la información queda contradictoria. Un esquema equilibrado ahorra memoria y consultas lentas.",
        f: "Las herramientas de análisis sugerirán automáticamente mejoras al esquema según el uso real de la app, y las migraciones versionadas y automatizadas serán parte estándar del flujo de publicación.",
        c: "-- Migración de esquema (Room)\nALTER TABLE usuario ADD COLUMN telefono TEXT;" }
    ] },
  { titulo: "Integración de Bases de Datos en Aplicaciones Móviles", resumen: "Local, nube, seguridad y autenticación", lab: "sync",
    temas: [
      { t: "Bases de datos locales y en la nube",
        q: "La base local (SQLite, Room, Core Data, Realm) guarda datos en el dispositivo y responde sin red. La base en la nube (Firebase Firestore, Supabase, PostgreSQL gestionado, AWS Amplify) centraliza la información para todos los usuarios. La arquitectura más robusta combina ambas: la interfaz lee siempre de la local y una capa de sincronización sube y baja cambios.",
        p: "Solo local significa que los datos se pierden al cambiar de teléfono. Solo nube significa app inútil sin conexión. La combinación ofrece velocidad, disponibilidad y respaldo.",
        f: "Se imponen las bases en el borde y la replicación automática, donde la base de datos se mantiene sincronizada sin escribir código manual. También aparecen estrategias de cobro por uso que obligan a optimizar lecturas y escrituras.",
        c: "// Patrón repositorio (idea)\nfun obtenerNotas() {\n  mostrar(local.leer());          // inmediato\n  nube.leer().also { local.guardar(it); mostrar(it) }\n}" },
      { t: "Seguridad y autenticación",
        q: "La seguridad protege los datos con autenticación (quién eres), autorización (qué puedes hacer) y cifrado (en tránsito con HTTPS y en reposo con bases cifradas como SQLCipher). Se usan tokens (JWT, OAuth 2.0), biometría, llaves de acceso (passkeys) y reglas de seguridad del lado del servidor. Las contraseñas nunca se guardan en texto plano, sino con funciones de hash seguras.",
        p: "Una filtración daña la reputación, genera sanciones por leyes de protección de datos y expone a los usuarios. Las tiendas de aplicaciones exigen declarar qué datos se recopilan y cómo se protegen.",
        f: "Las passkeys reemplazarán gradualmente a las contraseñas, el almacén seguro del hardware guardará las claves y se normalizará el cifrado de extremo a extremo y la privacidad diferencial.",
        c: "// Nunca guardes claves en el código\n// Mal:  const API_KEY = 'abc123';\n// Bien: pedir un token temporal al servidor\n//       y guardarlo en el almacén seguro del sistema." }
    ] },
  { titulo: "Consultas y Operaciones en Bases de Datos Móviles", resumen: "SQL y operaciones CRUD", lab: "crud",
    temas: [
      { t: "Consultas SQL para obtener y gestionar datos",
        q: "SQL es el lenguaje estándar para preguntar a una base relacional. SELECT lee datos, WHERE filtra, ORDER BY ordena, LIMIT acota, GROUP BY agrupa y JOIN une tablas relacionadas. En móvil se usan consultas parametrizadas con marcadores para evitar la inyección SQL, un ataque que manipula la consulta con texto malicioso.",
        p: "Consultas mal escritas traen datos de más, gastan batería y exponen vulnerabilidades. Saber pedir exactamente lo necesario hace las apps más rápidas y seguras.",
        f: "Los lenguajes naturales a SQL con IA se usarán para prototipar, pero siempre con revisión humana. Las consultas reactivas, que avisan a la interfaz cuando los datos cambian, serán la norma.",
        c: "SELECT u.nombre, COUNT(p.id) AS pedidos\nFROM usuario u\nLEFT JOIN pedido p ON p.usuario_id = u.id\nWHERE u.activo = 1\nGROUP BY u.id\nORDER BY pedidos DESC\nLIMIT 10;" },
      { t: "Inserción, actualización y eliminación de registros",
        q: "Estas operaciones, junto con la lectura, forman el CRUD: crear (INSERT), leer (SELECT), actualizar (UPDATE) y eliminar (DELETE). Se agrupan en transacciones, que garantizan que todo el conjunto se aplique o nada se aplique. Muchas apps usan borrado lógico: en lugar de eliminar, marcan el registro como borrado para poder sincronizarlo y recuperarlo.",
        p: "Un UPDATE o DELETE sin WHERE puede afectar a toda la tabla. Las transacciones evitan datos a medias si la app se cierra o el teléfono se queda sin batería.",
        f: "Se generalizan el historial de cambios, la restauración de versiones y las operaciones registradas como eventos, útiles para sincronizar y auditar.",
        c: "BEGIN;\nINSERT INTO tarea(titulo, hecho) VALUES (?, 0);\nUPDATE tarea SET hecho = 1 WHERE id = ?;\nDELETE FROM tarea WHERE id = ?;\nCOMMIT;" }
    ] },
  { titulo: "Optimización y Rendimiento de Bases de Datos Móviles", resumen: "Estrategias, indexación y caché", lab: "indices",
    temas: [
      { t: "Estrategias para optimizar el rendimiento",
        q: "Optimizar es lograr que la base responda rápido gastando pocos recursos. Se consigue paginando resultados, seleccionando solo las columnas necesarias, agrupando escrituras en transacciones, ejecutando operaciones fuera del hilo principal, evitando consultas repetidas y limpiando datos antiguos. Se mide con el plan de ejecución (EXPLAIN QUERY PLAN) y con perfiladores.",
        p: "Una consulta lenta congela la pantalla y produce el mensaje de que la aplicación no responde. En móvil, además, cada operación innecesaria consume batería.",
        f: "El análisis automático de rendimiento en producción detectará consultas problemáticas en dispositivos reales y propondrá correcciones, mientras que la ejecución en segundo plano será cada vez más restringida por el sistema.",
        c: "EXPLAIN QUERY PLAN\nSELECT * FROM pedido WHERE usuario_id = 7;\n-- Si dice SCAN, falta un índice." },
      { t: "Indexación y caché de datos",
        q: "Un índice es una estructura auxiliar, como el índice de un libro, que permite encontrar registros sin revisar toda la tabla. La caché guarda en memoria o en disco el resultado de consultas costosas para reutilizarlo. Se debe definir una política de vigencia para decidir cuándo el dato guardado deja de ser válido.",
        p: "Un índice puede convertir una búsqueda de segundos en una de milisegundos, pero cada índice ocupa espacio y hace más lentas las escrituras. Una caché mal invalidada muestra información vieja.",
        f: "Se espera indexación adaptativa, caché inteligente que predice qué datos necesitará el usuario y búsqueda vectorial indexada para funciones de IA locales.",
        c: "CREATE INDEX idx_pedido_usuario\n  ON pedido(usuario_id);" }
    ] },
  { titulo: "Proyecto Final de Integración de Base de Datos en Aplicación Móvil", resumen: "Planificación, construcción y entrega", lab: "proyecto",
    temas: [
      { t: "Planificación y arquitectura del proyecto",
        q: "El proyecto final integra todo lo aprendido en una app funcional, por ejemplo un gestor de tareas, una tienda pequeña o un diario personal. Se define el problema, se levantan requisitos, se diseña el modelo de datos, se elige una base local y una nube, se define la arquitectura en capas (interfaz, lógica, repositorio, base de datos) y se planifican entregas cortas.",
        p: "Un proyecto completo es la mejor carta de presentación profesional. Demuestra que sabes diseñar, construir, proteger y optimizar una solución de principio a fin.",
        f: "Los equipos usarán asistentes de IA para acelerar tareas repetitivas, pero se valorará más la capacidad de tomar decisiones de arquitectura, documentar y justificar cada elección.",
        c: "app/\n  ui/          pantallas\n  domain/      reglas de negocio\n  data/\n    local/     Room o SQLite\n    remote/    API o nube\n    repo/      sincronización" },
      { t: "Construcción, pruebas, entrega y documentación",
        q: "La construcción se hace por iteraciones: primero el esquema y las operaciones CRUD, luego la interfaz, la sincronización, la autenticación y por último la optimización. Se escriben pruebas de las consultas con una base en memoria, se revisa la seguridad y se documenta el proyecto en un README con instrucciones, capturas y decisiones técnicas, publicado en GitHub.",
        p: "Un repositorio ordenado con historial de commits claro y documentación es lo primero que revisan los reclutadores. Las pruebas dan seguridad para seguir mejorando sin romper nada.",
        f: "Se tenderá a la entrega continua con compilaciones y pruebas automáticas en cada cambio, además de métricas de calidad y privacidad como parte de la publicación.",
        c: "git checkout -b feature/sincronizacion\ngit commit -m \"feat: sincronizacion offline\"\ngit push origin feature/sincronizacion" }
    ] }
];

const $ = (s, r = document) => r.querySelector(s);
const esc = s => { const d = document.createElement("div"); d.textContent = s; return d.innerHTML; };

/* ===== Laboratorios ===== */
const labs = {
  tipos(b) {
    const d = {
      "App de chat": ["Documental o SQL con sincronización", "Mensajes como documentos con marca de tiempo. Local: Room o SQLite. Nube: Firestore o Supabase."],
      "Tienda en línea": ["Relacional (SQL)", "Pedidos, productos y clientes con relaciones fuertes y transacciones. SQLite local y PostgreSQL en la nube."],
      "Sensores y salud": ["Series de tiempo", "Muchas lecturas ordenadas por tiempo. Se agrupan en lotes y se resumen para ahorrar espacio."],
      "Red social": ["Grafos y documentos", "Las conexiones entre personas se consultan mejor con modelos de grafos o relaciones bien indexadas."],
      "Asistente con IA": ["Vectorial", "Se guardan representaciones numéricas de textos e imágenes para buscar por significado."]
    };
    b.innerHTML = "<h3>Laboratorio: ¿qué base elegir?</h3><div class='chips'></div><div class='out'>Elige el tipo de aplicación.</div>";
    Object.keys(d).forEach(k => {
      const c = document.createElement("button"); c.className = "chip"; c.type = "button"; c.textContent = k;
      c.onclick = () => { b.querySelectorAll(".chip").forEach(x => x.classList.remove("on")); c.classList.add("on");
        $(".out", b).innerHTML = "<strong>Recomendado: " + d[k][0] + ".</strong><br>" + d[k][1]; };
      $(".chips", b).appendChild(c);
    });
  },
  normaliza(b) {
    b.innerHTML = "<h3>Laboratorio: normalizar una tabla</h3><p>Una sola tabla repite al cliente en cada pedido.</p><div class='out' id='nz'></div><div class='chips' style='margin-top:10px'><button class='chip' type='button' id='nzGo'>Normalizar</button><button class='chip' type='button' id='nzBack'>Deshacer</button></div>";
    const out = $("#nz", b);
    const crudo = () => { out.innerHTML = "<table><tr><th>pedido</th><th>cliente</th><th>ciudad</th><th>producto</th></tr><tr><td>1</td><td>Ana</td><td>Manizales</td><td>Libro</td></tr><tr><td>2</td><td>Ana</td><td>Manizales</td><td>Lápiz</td></tr><tr><td>3</td><td>Luis</td><td>Bogotá</td><td>Libro</td></tr></table><p class='warn'>Ana y Manizales se repiten.</p>"; };
    crudo();
    $("#nzGo", b).onclick = () => { out.innerHTML = "<strong>cliente</strong><table><tr><th>id</th><th>nombre</th><th>ciudad</th></tr><tr><td>1</td><td>Ana</td><td>Manizales</td></tr><tr><td>2</td><td>Luis</td><td>Bogotá</td></tr></table><strong>pedido</strong><table><tr><th>id</th><th>cliente_id</th><th>producto</th></tr><tr><td>1</td><td>1</td><td>Libro</td></tr><tr><td>2</td><td>1</td><td>Lápiz</td></tr><tr><td>3</td><td>2</td><td>Libro</td></tr></table><p class='ok'>Sin repetición: cambiar la ciudad de Ana se hace en un solo sitio.</p>"; };
    $("#nzBack", b).onclick = crudo;
  },
  sync(b) {
    b.innerHTML = "<h3>Laboratorio: sin conexión y sincronización</h3><div class='chips'><button class='chip on' type='button' id='net'>Conexión: activa</button></div><input type='text' id='nota' placeholder='Escribe una nota' aria-label='Nota'> <button class='chip' type='button' id='save'>Guardar</button> <button class='chip' type='button' id='push'>Sincronizar</button><div class='out' id='lst'>Sin notas.</div><h3 style='margin-top:14px'>Hash seguro de contraseña</h3><input type='password' id='pw' placeholder='Contraseña de prueba' aria-label='Contraseña'><div class='out' id='hash'>El hash SHA-256 aparecerá aquí.</div>";
    let on = true; const notas = [];
    const pinta = () => { $("#lst", b).innerHTML = notas.length ? notas.map(n => esc(n.t) + " - " + (n.s ? "<span class='ok'>en la nube</span>" : "<span class='warn'>pendiente</span>")).join("<br>") : "Sin notas."; };
    $("#net", b).onclick = e => { on = !on; e.target.classList.toggle("on", on); e.target.textContent = "Conexión: " + (on ? "activa" : "sin red"); };
    $("#save", b).onclick = () => { const i = $("#nota", b); if (!i.value.trim()) return; notas.push({ t: i.value.trim(), s: on }); i.value = ""; pinta(); };
    $("#push", b).onclick = () => { if (!on) { $("#lst", b).insertAdjacentHTML("beforeend", "<br><span class='warn'>Sin red: los cambios quedan en la base local.</span>"); return; } notas.forEach(n => n.s = true); pinta(); };
    $("#pw", b).oninput = async e => {
      const o = $("#hash", b);
      if (!window.crypto || !crypto.subtle) { o.textContent = "El navegador no ofrece crypto.subtle en este contexto."; return; }
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e.target.value));
      o.textContent = Array.from(new Uint8Array(buf)).map(x => x.toString(16).padStart(2, "0")).join("");
    };
  },
  crud(b) {
    let datos = [{ id: 1, titulo: "Estudiar SQL", hecho: 0 }, { id: 2, titulo: "Crear la app", hecho: 0 }], sig = 3, filtro = "";
    b.innerHTML = "<h3>Laboratorio: mini base de datos</h3><input type='text' id='ti' placeholder='Título de tarea' aria-label='Título'> <div class='chips' style='margin-top:8px'><button class='chip' type='button' data-a='i'>INSERT</button><button class='chip' type='button' data-a='u'>UPDATE</button><button class='chip' type='button' data-a='d'>DELETE</button><button class='chip' type='button' data-a='all'>SELECT todas</button><button class='chip' type='button' data-a='p'>SELECT pendientes</button></div><code class='sql' id='sql'>-- Ejecuta una operación</code><div class='out' id='res'></div>";
    const pinta = lista => { $("#res", b).innerHTML = lista.length ? "<table><tr><th>id</th><th>titulo</th><th>hecho</th></tr>" + lista.map(r => "<tr><td>" + r.id + "</td><td>" + esc(r.titulo) + "</td><td>" + r.hecho + "</td></tr>").join("") + "</table>" : "Sin resultados."; };
    const sql = s => { $("#sql", b).textContent = s; };
    pinta(datos);
    b.addEventListener("click", e => {
      const a = e.target.dataset && e.target.dataset.a; if (!a) return;
      const ti = $("#ti", b);
      if (a === "i") { const t = ti.value.trim() || "Nueva tarea"; datos.push({ id: sig++, titulo: t, hecho: 0 }); sql("INSERT INTO tarea(titulo, hecho) VALUES ('" + t + "', 0);"); ti.value = ""; filtro = ""; pinta(datos); }
      if (a === "u") { const r = datos.find(x => !x.hecho); if (r) { r.hecho = 1; sql("UPDATE tarea SET hecho = 1 WHERE id = " + r.id + ";"); } else sql("-- No hay tareas pendientes"); pinta(datos); }
      if (a === "d") { const r = datos.pop(); if (r) sql("DELETE FROM tarea WHERE id = " + r.id + ";"); else sql("-- La tabla está vacía"); pinta(datos); }
      if (a === "all") { sql("SELECT * FROM tarea;"); pinta(datos); }
      if (a === "p") { sql("SELECT * FROM tarea WHERE hecho = 0;"); pinta(datos.filter(x => !x.hecho)); }
    });
  },
  indices(b) {
    const N = 100000;
    b.innerHTML = "<h3>Laboratorio: índice y caché</h3><p>Tabla de " + N.toLocaleString("es") + " registros. Busca el id:</p><input type='number' id='q' min='1' max='" + N + "' value='87654' aria-label='Id'> <button class='chip' type='button' id='s1'>Sin índice</button> <button class='chip' type='button' id='s2'>Con índice</button><div class='meter'><span id='m1'></span></div><div class='meter'><span id='m2'></span></div><div class='out' id='o'>Compara cuántas filas se revisan.</div><h3 style='margin-top:14px'>Caché</h3><button class='chip' type='button' id='c'>Consultar perfil</button><div class='out' id='co'>Primera consulta: disco. Segunda: caché.</div>";
    const val = () => Math.min(N, Math.max(1, +$("#q", b).value || 1));
    $("#s1", b).onclick = () => { const v = val(); $("#m1", b).style.width = (v / N * 100) + "%"; $("#o", b).innerHTML = "Sin índice: se revisaron <b>" + v.toLocaleString("es") + "</b> filas (recorrido completo)."; };
    $("#s2", b).onclick = () => { const v = val(), p = Math.ceil(Math.log2(N)); $("#m2", b).style.width = Math.max(1, p / N * 100) + "%"; $("#o", b).innerHTML = "Con índice (árbol B): unos <b>" + p + "</b> pasos para llegar al id " + v + "."; };
    const cache = new Map();
    $("#c", b).onclick = () => { const o = $("#co", b);
      if (cache.has("perfil")) { o.innerHTML = "<span class='ok'>Caché: 2 ms</span> (sin ir a disco)."; }
      else { o.textContent = "Leyendo de disco..."; setTimeout(() => { cache.set("perfil", 1); o.innerHTML = "<span class='warn'>Disco: 120 ms</span>. Dato guardado en caché."; }, 600); } };
  },
  proyecto(b) {
    const items = ["Definir problema y requisitos", "Diseñar diagrama entidad-relación", "Crear tablas y relaciones", "Implementar CRUD con consultas parametrizadas", "Agregar base local y sincronización", "Proteger con autenticación y cifrado", "Crear índices y medir rendimiento", "Probar y escribir el README", "Publicar en GitHub"];
    b.innerHTML = "<h3>Laboratorio: lista de entrega del proyecto</h3><div class='meter'><span id='pm'></span></div><p id='pt'></p>" + items.map((t, i) => "<label class='check'><input type='checkbox' data-i='" + i + "'>" + t + "</label>").join("");
    const act = () => { const n = b.querySelectorAll("input:checked").length; $("#pm", b).style.width = (n / items.length * 100) + "%"; $("#pt", b).textContent = n + " de " + items.length + " pasos" + (n === items.length ? ". Proyecto listo para entregar." : "."); };
    b.addEventListener("change", act); act();
  }
};

/* ===== Construcción ===== */
const acc = $("#accordion"), abiertos = new Set();
modulos.forEach((m, i) => {
  const s = document.createElement("article"); s.className = "module";
  const th = m.temas.map(t => "<div class='topic' data-text='" + esc(t.t + " " + t.q).toLowerCase().replace(/'/g, "") + "'><h3>" + esc(t.t) + "</h3><h4>Qué es</h4><p>" + esc(t.q) + "</p><h4>Por qué es importante</h4><p>" + esc(t.p) + "</p><h4>Futuro</h4><p>" + esc(t.f) + "</p><h4>Ejemplo</h4><pre>" + esc(t.c) + "</pre></div>").join("");
  s.innerHTML = "<button class='mod-btn' type='button' aria-expanded='false'><span class='num'>" + (i + 1) + "</span><span class='mod-title'>Módulo " + (i + 1) + ": " + esc(m.titulo) + "<small>" + esc(m.resumen) + "</small></span><span class='chev'>&#9662;</span></button><div class='panel'><div class='panel-in'><div class='panel-body'>" + th + "<div class='lab'></div></div></div></div>";
  acc.appendChild(s);
  labs[m.lab]($(".lab", s));
  $(".mod-btn", s).onclick = () => alternar(s, i);
});

function alternar(s, i, f) {
  const a = f === undefined ? !s.classList.contains("open") : f;
  s.classList.toggle("open", a);
  $(".mod-btn", s).setAttribute("aria-expanded", a);
  a ? abiertos.add(i) : abiertos.delete(i);
  $("#progText").textContent = abiertos.size + " de " + modulos.length + " módulos abiertos";
  $("#progBar").style.width = (abiertos.size / modulos.length * 100) + "%";
}
const mods = () => Array.from(document.querySelectorAll(".module"));
$("#expandAll").onclick = () => mods().forEach((s, i) => alternar(s, i, true));
$("#collapseAll").onclick = () => mods().forEach((s, i) => alternar(s, i, false));
$("#search").oninput = e => {
  const q = e.target.value.trim().toLowerCase(); let tot = 0;
  mods().forEach((s, i) => { let v = 0;
    s.querySelectorAll(".topic").forEach(t => { const ok = !q || t.dataset.text.includes(q); t.style.display = ok ? "" : "none"; if (ok) v++; });
    s.style.display = v ? "" : "none"; tot += v; if (q && v) alternar(s, i, true); });
  $("#noResult").hidden = tot > 0;
};

/* ===== Efectos: aparición, contadores, escritura y tema ===== */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { threshold: .1 }) : null;
mods().forEach(s => io ? io.observe(s) : s.classList.add("show"));

document.querySelectorAll("[data-n]").forEach(el => {
  const fin = +el.dataset.n; let n = 0;
  const id = setInterval(() => { n++; el.textContent = n; if (n >= fin) clearInterval(id); }, 120);
});

const frases = ["Android e iOS", "Flutter y React Native", "trabajo sin conexión", "inteligencia artificial local"];
let fi = 0, ci = 0, borrando = false;
(function escribir() {
  const el = $("#typed"), f = frases[fi];
  ci += borrando ? -1 : 1; el.textContent = f.slice(0, ci);
  let w = borrando ? 40 : 90;
  if (!borrando && ci === f.length) { borrando = true; w = 1400; }
  else if (borrando && ci === 0) { borrando = false; fi = (fi + 1) % frases.length; w = 300; }
  setTimeout(escribir, w);
})();

$("#theme").onclick = () => {
  const r = document.documentElement, osc = r.dataset.theme === "dark";
  r.dataset.theme = osc ? "light" : "dark";
  $("#theme").textContent = osc ? "Modo oscuro" : "Modo claro";
};
