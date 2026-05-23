window.onload = function () {

  let paso  = 0;
  let score = 0;
  let nombreUsuario = "";
  const PUNTAJE_PERFECTO = 700;
  const piezasColocadas = {};

  const orden = ["board", "cpu", "cooler", "ram", "gpu", "ssd", "psu"];

  const textos = [
    "Paso 1: Coloca la placa base en el chasis",
    "Paso 2: Instala la CPU en su socket",
    "Paso 3: Coloca el disipador sobre la CPU",
    "Paso 4: Instala los módulos de RAM",
    "Paso 5: Instala la GPU en el slot PCIe",
    "Paso 6: Instala el SSD M.2",
    "Paso 7: Instala la fuente de poder"
  ];

  const tooltips = {
    board : "Placa Base – columna vertebral de la PC",
    cpu   : "CPU – el cerebro que procesa toda la información",
    cooler: "Disipador – mantiene la CPU a temperatura segura",
    ram   : "RAM – memoria de trabajo de alta velocidad",
    gpu   : "GPU – procesa gráficos y video",
    ssd   : "SSD M.2 – almacenamiento ultrarrápido",
    psu   : "Fuente de poder – suministra electricidad a todo"
  };

  const zona           = document.getElementById("zona-pc");
  const pcBase         = document.getElementById("pc-base");
  const mensaje        = document.getElementById("mensaje");
  const scoreText      = document.getElementById("score");
  const pasoTexto      = document.getElementById("paso-texto");
  const btnReset       = document.getElementById("btn-reset");


  const overlay        = document.getElementById("overlay-victoria");
  const scoreFinal     = document.getElementById("score-final");
  const btnVolver      = document.getElementById("btn-volver");
  const resultadoTitulo= document.getElementById("resultado-titulo");
  const resultadoMsg   = document.getElementById("resultado-msg");
  const premioZona     = document.getElementById("premio-zona");
  const btnCertificado = document.getElementById("btn-certificado");


  const overlayNombre  = document.getElementById("overlay-nombre");
  const inputNombre    = document.getElementById("input-nombre");
  const btnComenzar    = document.getElementById("btn-comenzar");

 
  overlayNombre.classList.add("activo");

  btnComenzar.addEventListener("click", () => {
    const val = inputNombre.value.trim();
    if (!val) {
      inputNombre.style.borderColor = "#ff4d4d";
      inputNombre.placeholder = "¡Escribe tu nombre primero!";
      return;
    }
    nombreUsuario = val;
    overlayNombre.classList.remove("activo");
  });

  inputNombre.addEventListener("keypress", e => {
    if (e.key === "Enter") btnComenzar.click();
  });


  const tip = document.createElement("div");
  tip.id = "tooltip";
  document.body.appendChild(tip);

  document.querySelectorAll(".piezas img").forEach(img => {
    img.addEventListener("mouseenter", () => {
      tip.textContent = tooltips[img.id] || "";
      tip.classList.add("visible");
    });
    img.addEventListener("mousemove", e => {
      tip.style.left = (e.clientX + 14) + "px";
      tip.style.top  = (e.clientY - 10) + "px";
    });
    img.addEventListener("mouseleave", () => {
      tip.classList.remove("visible");
    });
    img.addEventListener("dragstart", e => {
      e.dataTransfer.setData("id", img.id);
      tip.classList.remove("visible");
    });
  });

 
  zona.addEventListener("dragover", e => e.preventDefault());

  zona.addEventListener("drop", function (e) {
    e.preventDefault();

    const id = e.dataTransfer.getData("id");
    if (!id) return;


    if (id === "board") {
      if (orden[paso] !== "board") {
        error("❌ Debes empezar instalando la placa base");
        return;
      }
      if (piezasColocadas.board) return;

      const pieza = document.getElementById("board");
      pieza.style.position = "absolute";
      pieza.style.top      = "0%";
      pieza.style.left     = "0%";
      pieza.style.width    = "100%";
      pieza.style.height   = "auto";
      pieza.draggable      = false;
      pieza.classList.add("colocado");
      pcBase.appendChild(pieza);

      piezasColocadas.board = true;
      correcto("✅ ¡Placa base instalada!");
      sumarPuntos(100);
      paso++;
      actualizarPaso();
      return;
    }


    if (piezasColocadas[id]) return;

    if (orden[paso] !== id) {
      error("❌ Orden incorrecto — sigue los pasos");
      return;
    }

    if (!piezasColocadas.board) {
      error("❌ Primero coloca la placa base");
      return;
    }

    const zonaRect = zona.getBoundingClientRect();
    const guia     = document.getElementById("guia-" + id);

    if (!guia || guia.style.display === "none") return;

    const guiaRect = guia.getBoundingClientRect();

    const mouseRelX = (e.clientX - zonaRect.left) / zonaRect.width;
    const mouseRelY = (e.clientY - zonaRect.top)  / zonaRect.height;

    const guiaRelLeft   = (guiaRect.left   - zonaRect.left) / zonaRect.width;
    const guiaRelRight  = (guiaRect.right  - zonaRect.left) / zonaRect.width;
    const guiaRelTop    = (guiaRect.top    - zonaRect.top)  / zonaRect.height;
    const guiaRelBottom = (guiaRect.bottom - zonaRect.top)  / zonaRect.height;

    const margen = 0.08;

    const dentro =
      mouseRelX >= guiaRelLeft   - margen &&
      mouseRelX <= guiaRelRight  + margen &&
      mouseRelY >= guiaRelTop    - margen &&
      mouseRelY <= guiaRelBottom + margen;

    if (!dentro) {
      error("❌ Suéltala sobre la zona marcada");
      return;
    }

    const baseRect = pcBase.getBoundingClientRect();

    const centroPct = {
      top  : ((guiaRect.top  + guiaRect.height / 2 - baseRect.top)  / baseRect.height) * 100,
      left : ((guiaRect.left + guiaRect.width  / 2 - baseRect.left) / baseRect.width)  * 100
    };

    const pieza = document.getElementById(id);
    pieza.style.position      = "absolute";
    pieza.style.top           = centroPct.top  + "%";
    pieza.style.left          = centroPct.left + "%";
    pieza.style.transform     = "translate(-50%, -50%)";
    pieza.style.pointerEvents = "none";
    pieza.draggable           = false;
    pieza.classList.add("colocado");

    guia.style.display = "none";
    pcBase.appendChild(pieza);

    piezasColocadas[id] = true;
    correcto("✅ ¡" + id.toUpperCase() + " instalada correctamente!");
    sumarPuntos(100);
    paso++;

    if (paso < textos.length) {
      actualizarPaso();
    } else {
      pasoTexto.textContent = "🎉 ¡PC completa!";
      correcto("🔥 ¡Ensamblaje completado!");
      mostrarResultado();
    }
  });

  if (btnReset) btnReset.addEventListener("click", reiniciar);

  if (btnVolver) btnVolver.addEventListener("click", () => {
    overlay.classList.remove("activo", "perfecto");
    reiniciar();
   
    inputNombre.value = "";
    inputNombre.style.borderColor = "";
    inputNombre.placeholder = "Escribe tu nombre aquí...";
    overlayNombre.classList.add("activo");
  });

  function reiniciar() {
    paso  = 0;
    score = 0;
    nombreUsuario = "";
    Object.keys(piezasColocadas).forEach(k => delete piezasColocadas[k]);

    scoreText.textContent = "Puntos: 0";
    mensaje.textContent   = "";
    mensaje.className     = "";
    actualizarPaso();

    const panelPiezas = document.querySelector(".piezas");
    orden.forEach(id => {
      const pieza = document.getElementById(id);
      if (!pieza) return;
      pieza.removeAttribute("style");
      pieza.draggable = true;
      pieza.classList.remove("colocado");
      panelPiezas.appendChild(pieza);
    });

    document.querySelectorAll(".guia").forEach(g => {
      g.style.display = "";
    });
  }

  function mostrarResultado() {
    if (!overlay) return;
    if (scoreFinal) scoreFinal.textContent = score;

    if (score >= PUNTAJE_PERFECTO) {
     
      resultadoTitulo.textContent      = "🏆 ¡INCREÍBLE, " + nombreUsuario + "!";
      resultadoMsg.textContent         = "¡Ensamblaste la PC perfectamente sin ningún error! ¡Eres un genio de la tecnología!";
      premioZona.style.display         = "block";
      btnCertificado.style.display     = "inline-block";
      overlay.classList.add("activo", "perfecto");
    } else {
    
      resultadoTitulo.textContent      = "💪 ¡Casi lo logras, " + nombreUsuario + "!";
      resultadoMsg.textContent         = "Cometiste algunos errores en el ensamble. ¡Inténtalo de nuevo, tú puedes!";
      premioZona.style.display         = "none";
      btnCertificado.style.display     = "none";
      overlay.classList.add("activo");
      overlay.classList.remove("perfecto");
    }
  }

  
  if (btnCertificado) {
    btnCertificado.addEventListener("click", () => {
      generarCertificado(nombreUsuario);
    });
  }

  function generarCertificado(nombre) {
    const canvas  = document.createElement("canvas");
    canvas.width  = 900;
    canvas.height = 620;
    const ctx     = canvas.getContext("2d");

  
    ctx.fillStyle = "#fffdf0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

  
    ctx.strokeStyle = "#c9a84c";
    ctx.lineWidth   = 10;
    ctx.strokeRect(15, 15, canvas.width - 30, canvas.height - 30);
    ctx.strokeStyle = "#f0c040";
    ctx.lineWidth   = 3;
    ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

    
    [[40,40],[860,40],[40,580],[860,580]].forEach(([x, y]) => {
      ctx.fillStyle = "#c9a84c";
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
    });

  
    ctx.fillStyle = "#8B6914";
    ctx.font      = "bold 20px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("MUNDO ENSAMBLE", canvas.width / 2, 80);

 
    ctx.strokeStyle = "#c9a84c";
    ctx.lineWidth   = 1.5;
    ctx.beginPath();
    ctx.moveTo(200, 95); ctx.lineTo(700, 95);
    ctx.stroke();


    ctx.fillStyle = "#555";
    ctx.font      = "18px Georgia, serif";
    ctx.fillText("Certifica que", canvas.width / 2, 150);

  
    ctx.fillStyle = "#1a1a1a";
    ctx.font      = "bold 48px Georgia, serif";
    ctx.fillText(nombre, canvas.width / 2, 230);

   
    ctx.strokeStyle = "#c9a84c";
    ctx.lineWidth   = 1;
    ctx.beginPath();
    ctx.moveTo(150, 250); ctx.lineTo(750, 250);
    ctx.stroke();

  
    ctx.fillStyle = "#444";
    ctx.font      = "17px Georgia, serif";
    ctx.fillText("ha completado exitosamente el Simulador de Ensamble de PC", canvas.width / 2, 300);
    ctx.fillText("con puntaje perfecto de 700 puntos,", canvas.width / 2, 330);
    ctx.fillText("demostrando habilidades excepcionales en tecnología.", canvas.width / 2, 360);

   
    ctx.font = "72px serif";
    ctx.fillText("🏆", canvas.width / 2, 450);

    ctx.fillStyle = "#8B6914";
    ctx.font      = "bold 22px Georgia, serif";
    ctx.fillText("\"Técnico Junior en PC\"", canvas.width / 2, 510);

    
    const fecha = new Date().toLocaleDateString("es-CO", {
      year: "numeric", month: "long", day: "numeric"
    });
    ctx.fillStyle = "#888";
    ctx.font      = "14px Georgia, serif";
    ctx.fillText(fecha, canvas.width / 2, 560);

    
    const link    = document.createElement("a");
    link.download = "certificado-" + nombre.replace(/\s+/g, "-") + ".png";
    link.href     = canvas.toDataURL("image/png");
    link.click();
  }

  function sumarPuntos(p) {
    score += p;
    scoreText.textContent = "Puntos: " + score;
  }

  function restarPuntos(p) {
    score = Math.max(0, score - p);
    scoreText.textContent = "Puntos: " + score;
  }

  function correcto(txt) {
    mensaje.textContent = txt;
    mensaje.className   = "correcto";
  }

  function error(txt) {
    mensaje.textContent = txt;
    mensaje.className   = "error";
    restarPuntos(20);
  }

  function actualizarPaso() {
    pasoTexto.textContent = textos[paso] || "";
  }

};
