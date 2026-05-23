const chat  = document.getElementById("chat-box");
const input = document.getElementById("input");

let nombreUsuario = "";
let esperandoNombre = true;



function agregarMensaje(texto, tipo) {
  const contenedor = document.createElement("div");
  contenedor.classList.add("mensaje", tipo);

  if (tipo === "bot") {
    contenedor.innerHTML = `
      <img src="img/bot.webp" class="avatar">
      <div class="contenido">
        <span class="nombre-chat">Soporte</span>
        <p>${texto}</p>
      </div>`;
  } else {
    contenedor.innerHTML = `
      <div class="contenido user-contenido">
        <span class="nombre-chat">Tú</span>
        <p>${texto}</p>
      </div>`;
  }

  chat.appendChild(contenedor);
  chat.scrollTop = chat.scrollHeight;
}

function escribiendo(callback, delay = 800) {
  const typing = document.createElement("div");
  typing.classList.add("mensaje", "bot", "typing");
  typing.innerHTML = `<img src="img/bot.webp" class="avatar"><span>Escribiendo...</span>`;
  chat.appendChild(typing);
  chat.scrollTop = chat.scrollHeight;
  setTimeout(() => { typing.remove(); callback(); }, delay);
}

function mostrarOpciones(opciones, callback) {
 
  document.querySelectorAll(".opciones").forEach(o => o.remove());

  const cont = document.createElement("div");
  cont.classList.add("opciones");

  opciones.forEach(op => {
    const btn = document.createElement("button");
    btn.textContent = op;
    btn.onclick = () => {
      agregarMensaje(op, "user");
      cont.remove();
      escribiendo(() => callback(op));
    };
    cont.appendChild(btn);
  });

  chat.appendChild(cont);
  chat.scrollTop = chat.scrollHeight;
}

function botonVolver() {
  const cont = document.createElement("div");
  cont.classList.add("opciones");
  const btn = document.createElement("button");
  btn.textContent = "🏠 Volver al menú principal";
  btn.classList.add("btn-volver-menu");
  btn.onclick = () => {
    cont.remove();
    escribiendo(() => menuPrincipal());
  };
  cont.appendChild(btn);
  chat.appendChild(cont);
  chat.scrollTop = chat.scrollHeight;
}



function menuPrincipal() {
  agregarMensaje(`¡Perfecto, ${nombreUsuario}! 😊 ¿Sobre qué componente tienes dudas hoy?`, "bot");
  mostrarOpciones(["🟢 RAM", "🔵 GPU", "💾 Almacenamiento"], elegirComponente);
}

function elegirComponente(op) {
  if (op === "🟢 RAM")           menuRAM();
  else if (op === "🔵 GPU")      menuGPU();
  else if (op === "💾 Almacenamiento") menuAlmacenamiento();
}

function menuRAM() {
  agregarMensaje(`Buena elección, ${nombreUsuario}. La RAM es fundamental para el rendimiento de tu PC. ¿Qué necesitas saber?`, "bot");
  mostrarOpciones(["📖 Información sobre la RAM", "⚠️ Tengo un problema con mi RAM"], opcionRAM);
}

function opcionRAM(op) {
  if (op === "📖 Información sobre la RAM") infoRAM();
  else problemasRAM();
}

function infoRAM() {
  agregarMensaje(`
    🧠 <b>¿Qué es la RAM?</b><br><br>
    La RAM (Memoria de Acceso Aleatorio) es donde tu PC guarda temporalmente los datos que está usando en este momento.<br><br>
    📌 <b>Datos clave:</b><br>
    • <b>DDR4</b>: La más común hoy en día, velocidades de 2133 a 3600 MHz<br>
    • <b>DDR5</b>: La más nueva, más rápida y eficiente, desde 4800 MHz<br>
    • <b>Capacidad recomendada</b>: 8GB mínimo, 16GB ideal para gaming/trabajo<br>
    • <b>Canales</b>: Instalar en doble canal (2 módulos) mejora el rendimiento hasta un 20%<br>
    • <b>Latencia</b>: Cuanto menor el CL (ej. CL16 vs CL18), más rápida la respuesta<br><br>
    💡 <b>Consejo de ${nombreUsuario}</b>: Siempre verifica que la RAM sea compatible con tu placa base antes de comprar.
  `, "bot");
  botonVolver();
}

function problemasRAM() {
  agregarMensaje(`Entiendo, ${nombreUsuario}. Vamos a ayudarte a resolver ese problema. ¿Qué necesitas?`, "bot");
  mostrarOpciones(["🔍 ¿Cómo identificar un fallo de RAM?", "🛠️ Fallos más comunes y soluciones"], subProblemasRAM);
}

function subProblemasRAM(op) {
  if (op === "🔍 ¿Cómo identificar un fallo de RAM?") identificarRAM();
  else fallosRAM();
}

function identificarRAM() {
  agregarMensaje(`
    🔍 <b>¿Cómo saber si tu RAM está fallando, ${nombreUsuario}?</b><br><br>
    Estas son las señales más comunes:<br><br>
    🔴 La PC no enciende o reinicia sola constantemente<br>
    🔴 Aparece la pantalla azul (BSOD) con errores de memoria<br>
    🔴 El sistema operativo no detecta toda la RAM instalada<br>
    🔴 El PC va muy lento aunque tengas poca cosa abierta<br>
    🔴 Errores al abrir programas o archivos que se corrompen<br><br>
    🛠️ <b>Herramienta recomendada</b>: Ejecuta <b>Windows Memory Diagnostic</b> (busca "diagnóstico de memoria" en el menú inicio) para hacer una prueba completa.
  `, "bot");
  botonVolver();
}

function fallosRAM() {
  agregarMensaje(`${nombreUsuario}, ¿cuál de estos fallos describes mejor tu problema?`, "bot");
  mostrarOpciones([
    "💻 La PC no enciende",
    "🔵 Pantalla azul (BSOD)",
    "❌ RAM no detectada por el sistema"
  ], solucionRAM);
}

function solucionRAM(op) {
  const soluciones = {
    "💻 La PC no enciende": `
      💻 <b>PC no enciende — Causa probable: RAM mal instalada</b><br><br>
      Sigue estos pasos, ${nombreUsuario}:<br><br>
      1️⃣ Apaga y desconecta el PC de la corriente<br>
      2️⃣ Retira los módulos de RAM<br>
      3️⃣ Limpia los contactos dorados con una goma de borrar suavemente<br>
      4️⃣ Vuelve a insertar firmemente hasta escuchar el <i>clic</i> de los seguros<br>
      5️⃣ Si tienes 2 módulos, prueba con uno solo en el slot A2<br>
      6️⃣ Enciende y verifica si el problema persiste<br><br>
      ✅ En la mayoría de casos esto soluciona el problema.
    `,
    "🔵 Pantalla azul (BSOD)": `
      🔵 <b>Pantalla azul (BSOD) — Error de memoria</b><br><br>
      Pasos para ${nombreUsuario}:<br><br>
      1️⃣ Anota el código de error que aparece en la pantalla azul<br>
      2️⃣ Ejecuta <b>Windows Memory Diagnostic</b> para confirmar el fallo<br>
      3️⃣ Si tienes 2 módulos, retira uno y prueba con cada uno por separado<br>
      4️⃣ Verifica en el BIOS que la velocidad de la RAM sea la correcta (XMP/EXPO)<br>
      5️⃣ Si el error persiste con un módulo específico, ese módulo está dañado y debe reemplazarse<br><br>
      ⚠️ Los códigos MEMORY_MANAGEMENT o PAGE_FAULT suelen indicar RAM defectuosa.
    `,
    "❌ RAM no detectada por el sistema": `
      ❌ <b>RAM no detectada — Posibles causas</b><br><br>
      Revisa esto, ${nombreUsuario}:<br><br>
      1️⃣ Verifica que el módulo esté en el slot correcto (consulta el manual de tu placa base)<br>
      2️⃣ Asegúrate de que los clips laterales del slot estén bien cerrados<br>
      3️⃣ Entra al BIOS y activa el perfil <b>XMP o EXPO</b> si la RAM es de alta velocidad<br>
      4️⃣ Actualiza el BIOS de tu placa base a la versión más reciente<br>
      5️⃣ Prueba el módulo en otro slot o en otra PC para descartar fallo físico<br><br>
      💡 Si el módulo no es detectado en ninguna PC, está dañado y necesita reemplazo.
    `
  };

  agregarMensaje(soluciones[op] || "No encontré información para esa opción.", "bot");
  botonVolver();
}

function menuGPU() {
  agregarMensaje(`¡Excelente, ${nombreUsuario}! La GPU es el corazón de los gráficos. ¿Qué necesitas saber?`, "bot");
  mostrarOpciones(["📖 Información sobre la GPU", "⚠️ Tengo un problema con mi GPU"], opcionGPU);
}

function opcionGPU(op) {
  if (op === "📖 Información sobre la GPU") infoGPU();
  else problemasGPU();
}

function infoGPU() {
  agregarMensaje(`
    🎮 <b>¿Qué es la GPU?</b><br><br>
    La GPU (Unidad de Procesamiento Gráfico) se encarga de renderizar imágenes, videos y gráficos 3D en tu pantalla.<br><br>
    📌 <b>Datos clave:</b><br>
    • <b>VRAM</b>: Es la memoria propia de la GPU. 8GB mínimo para gaming moderno, 12GB+ para creación de contenido<br>
    • <b>TDP</b>: Consumo de energía — asegúrate que tu fuente tenga suficiente potencia<br>
    • <b>Conectores</b>: Las GPU actuales usan PCIe 4.0 o 5.0 x16<br>
    • <b>Marcas principales</b>: NVIDIA (GeForce) y AMD (Radeon)<br>
    • <b>NVIDIA vs AMD</b>: NVIDIA lidera en ray tracing, AMD ofrece mejor precio/rendimiento en gama media<br><br>
    💡 <b>Tip para ${nombreUsuario}</b>: Verifica que tu fuente de poder tenga los conectores de 8 pines (PCIe) que necesita tu GPU.
  `, "bot");
  botonVolver();
}

function problemasGPU() {
  agregarMensaje(`Vamos a diagnosticar tu problema, ${nombreUsuario}. ¿Qué necesitas?`, "bot");
  mostrarOpciones(["🔍 ¿Cómo identificar un fallo de GPU?", "🛠️ Fallos más comunes y soluciones"], subProblemasGPU);
}

function subProblemasGPU(op) {
  if (op === "🔍 ¿Cómo identificar un fallo de GPU?") identificarGPU();
  else fallosGPU();
}

function identificarGPU() {
  agregarMensaje(`
    🔍 <b>¿Cómo saber si tu GPU está fallando, ${nombreUsuario}?</b><br><br>
    Señales de alerta:<br><br>
    🔴 Aparecen puntos, líneas o colores extraños en la pantalla (artefactos)<br>
    🔴 El ventilador de la GPU hace ruidos extraños o va al 100% todo el tiempo<br>
    🔴 Temperaturas superiores a 90°C durante uso normal<br>
    🔴 El sistema no detecta la GPU o usa la gráfica integrada<br>
    🔴 Cierres inesperados en juegos o aplicaciones gráficas<br>
    🔴 Pantalla negra al iniciar un juego<br><br>
    🛠️ <b>Herramienta recomendada</b>: Usa <b>GPU-Z</b> o <b>MSI Afterburner</b> para monitorear temperatura, uso y frecuencias en tiempo real.
  `, "bot");
  botonVolver();
}

function fallosGPU() {
  agregarMensaje(`${nombreUsuario}, ¿cuál describe mejor tu problema?`, "bot");
  mostrarOpciones([
    "🌈 Pantalla con artefactos visuales",
    "🌡️ Temperaturas muy altas",
    "❌ GPU no detectada por el sistema"
  ], solucionGPU);
}

function solucionGPU(op) {
  const soluciones = {
    "🌈 Pantalla con artefactos visuales": `
      🌈 <b>Artefactos visuales — Posible fallo de GPU o drivers</b><br><br>
      Pasos para ${nombreUsuario}:<br><br>
      1️⃣ Actualiza o reinstala los drivers de la GPU desde la web oficial de NVIDIA o AMD<br>
      2️⃣ Usa <b>DDU (Display Driver Uninstaller)</b> para eliminar drivers corruptos completamente<br>
      3️⃣ Verifica que el cable de video (HDMI/DisplayPort) esté bien conectado<br>
      4️⃣ Prueba con un cable diferente o un monitor diferente<br>
      5️⃣ Si el problema persiste, la GPU puede tener daño físico en la VRAM<br><br>
      ⚠️ Si los artefactos aparecen desde el arranque del sistema (antes de Windows), la GPU está físicamente dañada.
    `,
    "🌡️ Temperaturas muy altas": `
      🌡️ <b>Temperaturas altas — Riesgo de daño por calor</b><br><br>
      Soluciones para ${nombreUsuario}:<br><br>
      1️⃣ Limpia el polvo de los ventiladores y radiador de la GPU con aire comprimido<br>
      2️⃣ Mejora el flujo de aire del gabinete — verifica que los ventiladores estén bien orientados<br>
      3️⃣ Aumenta la curva de ventiladores con <b>MSI Afterburner</b><br>
      4️⃣ Si la GPU tiene más de 3 años, considera cambiar la pasta térmica<br>
      5️⃣ Temperatura normal en carga: 70-85°C. Por encima de 95°C es peligroso<br><br>
      💡 Un buen flujo de aire en el gabinete puede reducir hasta 15°C la temperatura de la GPU.
    `,
    "❌ GPU no detectada por el sistema": `
      ❌ <b>GPU no detectada — Pasos de diagnóstico</b><br><br>
      Revisa esto, ${nombreUsuario}:<br><br>
      1️⃣ Apaga el PC y verifica que la GPU esté bien insertada en el slot PCIe x16<br>
      2️⃣ Asegúrate de conectar los cables de alimentación PCIe de la fuente a la GPU<br>
      3️⃣ En el BIOS, verifica que el slot PCIe primario esté habilitado<br>
      4️⃣ Si tienes gráfica integrada, deshabilítala en el BIOS para forzar la GPU dedicada<br>
      5️⃣ Prueba la GPU en otro slot PCIe o en otra PC<br><br>
      ⚠️ Si la GPU no es detectada en ninguna PC, puede estar dañada la interfaz PCIe.
    `
  };

  agregarMensaje(soluciones[op] || "No encontré información para esa opción.", "bot");
  botonVolver();
}


function menuAlmacenamiento() {
  agregarMensaje(`¡Perfecto, ${nombreUsuario}! El almacenamiento es donde vive toda tu información. ¿Qué necesitas?`, "bot");
  mostrarOpciones(["📖 Información sobre almacenamiento", "⚠️ Tengo un problema con mi almacenamiento"], opcionAlmacenamiento);
}

function opcionAlmacenamiento(op) {
  if (op === "📖 Información sobre almacenamiento") tiposAlmacenamiento();
  else problemasAlmacenamiento();
}

function tiposAlmacenamiento() {
  agregarMensaje(`${nombreUsuario}, ¿sobre qué tipo de almacenamiento quieres saber?`, "bot");
  mostrarOpciones(["💿 SSD SATA", "🖴 HDD", "⚡ NVMe", "📦 M.2"], infoAlmacenamiento);
}

function infoAlmacenamiento(op) {
  const info = {
    "💿 SSD SATA": `
      💿 <b>SSD SATA — Sólido y confiable</b><br><br>
      📌 <b>Datos clave para ${nombreUsuario}:</b><br><br>
      • <b>Velocidad lectura</b>: ~500-560 MB/s<br>
      • <b>Velocidad escritura</b>: ~450-520 MB/s<br>
      • <b>Interfaz</b>: SATA III (el mismo conector que los discos duros tradicionales)<br>
      • <b>Factor de forma</b>: 2.5 pulgadas<br>
      • <b>Ventajas</b>: Silencioso, resistente a golpes, mucho más rápido que un HDD<br>
      • <b>Ideal para</b>: Actualizar un PC antiguo que tenga HDD<br><br>
      💡 Es la opción más económica para dar un salto de velocidad enorme respecto al HDD.
    `,
    "🖴 HDD": `
      🖴 <b>HDD — Disco duro tradicional</b><br><br>
      📌 <b>Datos clave para ${nombreUsuario}:</b><br><br>
      • <b>Velocidad lectura/escritura</b>: ~80-160 MB/s<br>
      • <b>Interfaz</b>: SATA III<br>
      • <b>Capacidades comunes</b>: 1TB, 2TB, 4TB, hasta 20TB<br>
      • <b>Ventajas</b>: Muy económico por GB, ideal para grandes cantidades de datos<br>
      • <b>Desventajas</b>: Lento, mecánico (puede dañarse con golpes), hace ruido<br>
      • <b>Ideal para</b>: Almacenamiento masivo de fotos, videos, backups<br><br>
      💡 Úsalo como disco secundario para almacenamiento, no como disco del sistema operativo.
    `,
    "⚡ NVMe": `
      ⚡ <b>NVMe — La velocidad al máximo</b><br><br>
      📌 <b>Datos clave para ${nombreUsuario}:</b><br><br>
      • <b>Velocidad lectura</b>: 3,500 - 7,000+ MB/s<br>
      • <b>Velocidad escritura</b>: 3,000 - 6,500+ MB/s<br>
      • <b>Interfaz</b>: PCIe 3.0, 4.0 o 5.0<br>
      • <b>Factor de forma</b>: M.2 (tarjeta pequeña que va directa en la placa base)<br>
      • <b>Ventajas</b>: Extremadamente rápido, sin cables, compacto<br>
      • <b>Ideal para</b>: Sistema operativo, juegos, edición de video profesional<br><br>
      💡 Un NVMe PCIe 4.0 puede ser hasta 12 veces más rápido que un SSD SATA.
    `,
    "📦 M.2": `
      📦 <b>M.2 — El factor de forma moderno</b><br><br>
      📌 <b>Aclaración importante para ${nombreUsuario}:</b><br><br>
      M.2 es el <b>factor de forma</b> (el tamaño físico de la ranura), no el tipo de velocidad.<br><br>
      • Un slot M.2 puede alojar discos <b>SATA</b> (lentos) o <b>NVMe</b> (rápidos)<br>
      • <b>Tamaños comunes</b>: 2242, 2260, 2280 (el más común)<br>
      • <b>Sin cables</b>: Se conecta directo a la placa base<br>
      • <b>Clave B vs M</b>: La mayoría de placas modernas usan clave M para NVMe<br><br>
      💡 Antes de comprar un M.2, verifica si tu placa base soporta M.2 SATA, M.2 NVMe o ambos — ¡no son iguales!
    `
  };

  agregarMensaje(info[op] || "No encontré información.", "bot");
  botonVolver();
}

function problemasAlmacenamiento() {
  agregarMensaje(`Vamos a resolver tu problema de almacenamiento, ${nombreUsuario}. ¿Qué necesitas?`, "bot");
  mostrarOpciones(["🔍 ¿Cómo identificar un fallo?", "🛠️ Fallos más comunes y soluciones"], subProblemasAlmacenamiento);
}

function subProblemasAlmacenamiento(op) {
  if (op === "🔍 ¿Cómo identificar un fallo?") identificarAlmacenamiento();
  else fallosAlmacenamiento();
}

function identificarAlmacenamiento() {
  agregarMensaje(`
    🔍 <b>¿Cómo saber si tu almacenamiento está fallando, ${nombreUsuario}?</b><br><br>
    Señales de alerta:<br><br>
    🔴 El PC tarda mucho en encender o abrir programas<br>
    🔴 Aparecen errores al copiar o mover archivos<br>
    🔴 Archivos que se corrompen o desaparecen solos<br>
    🔴 El disco no aparece en el explorador de archivos<br>
    🔴 Ruidos de clic repetitivos (en HDD — señal grave)<br>
    🔴 Windows muestra mensajes de error de disco<br><br>
    🛠️ <b>Herramientas recomendadas:</b><br>
    • <b>CrystalDiskInfo</b>: Muestra el estado de salud del disco (Good/Caution/Bad)<br>
    • <b>HD Sentinel</b>: Análisis completo con porcentaje de salud<br>
    • Para SSD/NVMe: usa el software del fabricante (Samsung Magician, WD Dashboard)
  `, "bot");
  botonVolver();
}

function fallosAlmacenamiento() {
  agregarMensaje(`${nombreUsuario}, ¿cuál describe mejor tu problema?`, "bot");
  mostrarOpciones([
    "🚫 Disco no detectado",
    "🐢 Lentitud extrema",
    "📁 Archivos corruptos o perdidos"
  ], solucionAlmacenamiento);
}

function solucionAlmacenamiento(op) {
  const soluciones = {
    "🚫 Disco no detectado": `
      🚫 <b>Disco no detectado — Pasos de diagnóstico</b><br><br>
      Revisa esto, ${nombreUsuario}:<br><br>
      1️⃣ <b>HDD/SSD SATA</b>: Verifica que el cable SATA y el de alimentación estén bien conectados<br>
      2️⃣ <b>M.2/NVMe</b>: Asegúrate de que el tornillo de sujeción esté puesto y el disco bien insertado<br>
      3️⃣ Entra al BIOS y verifica si el disco aparece en la lista de dispositivos<br>
      4️⃣ Si es nuevo, puede necesitar ser inicializado desde <b>Administración de discos</b> de Windows<br>
      5️⃣ Prueba el disco en otro PC o con otro cable para descartar fallo físico<br><br>
      ⚠️ Si el disco no aparece ni en el BIOS, el fallo es físico y los datos pueden estar en riesgo.
    `,
    "🐢 Lentitud extrema": `
      🐢 <b>Lentitud extrema — Causas y soluciones</b><br><br>
      Pasos para ${nombreUsuario}:<br><br>
      1️⃣ Verifica el estado del disco con <b>CrystalDiskInfo</b> — si dice "Caution" o "Bad", está fallando<br>
      2️⃣ <b>Para HDD</b>: Ejecuta la desfragmentación desde Windows (Herramientas > Optimizar unidad)<br>
      3️⃣ <b>Para SSD</b>: Ejecuta el comando TRIM (en Windows se hace automáticamente, pero verifica que esté activo)<br>
      4️⃣ Verifica que el disco no esté al 100% de uso en el Administrador de tareas<br>
      5️⃣ Libera espacio — un disco por encima del 90% de capacidad se vuelve muy lento<br><br>
      💡 Si el SSD tiene más de 5 años y siempre está lento, puede estar cerca del fin de su vida útil.
    `,
    "📁 Archivos corruptos o perdidos": `
      📁 <b>Archivos corruptos o perdidos — Recuperación</b><br><br>
      Pasos para ${nombreUsuario}:<br><br>
      1️⃣ Ejecuta en CMD como administrador: <b>sfc /scannow</b> para reparar archivos del sistema<br>
      2️⃣ También ejecuta: <b>chkdsk C: /f /r</b> para detectar y reparar sectores dañados<br>
      3️⃣ Si perdiste archivos, usa <b>Recuva</b> (gratuito) para intentar recuperarlos<br>
      4️⃣ Evita escribir nuevos datos en el disco si quieres recuperar archivos<br>
      5️⃣ Haz un backup inmediato de todo lo que puedas rescatar<br><br>
      ⚠️ Si el disco sigue corrompiendo archivos después de todo esto, debe ser reemplazado urgentemente.
    `
  };

  agregarMensaje(soluciones[op] || "No encontré información.", "bot");
  botonVolver();
}



function enviar() {
  const texto = input.value.trim();
  if (!texto) return;

  agregarMensaje(texto, "user");
  input.value = "";

  if (esperandoNombre) {
    nombreUsuario   = texto;
    esperandoNombre = false;

    input.disabled = true;
    input.placeholder = "Usa los botones para navegar 👆";
    document.querySelector(".input-area button").disabled = true;
    document.querySelector(".input-area button").style.opacity = "0.4";

    escribiendo(() => menuPrincipal());
  }
  
  }


input.addEventListener("keypress", e => {
  if (e.key === "Enter") enviar();
});


window.onload = () => {
  agregarMensaje("👋 ¡Hola! Soy tu asistente de soporte técnico de <b>Mundo Ensamble</b>. ¿Cómo te llamas?", "bot");
};
