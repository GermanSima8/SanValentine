// Variables globales
let intervaloReloj;
let intentosNo = 0;

// Inicializar corazones flotantes al cargar
document.addEventListener("DOMContentLoaded", function () {
  crearCorazonesFondo();

  // AHORA EL BOTÓN "No" SE DESACTIVA AL HACER CLIC
  const btnNo = document.getElementById("btnNo");
  if (btnNo) {
    btnNo.addEventListener("click", desactivarBotonNo);
  }
});

// Generar corazones flotantes
function crearCorazonesFondo() {
  const fondo = document.getElementById("fondo-corazones");
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.top = Math.random() * 100 + "%";
    heart.style.animationDelay = Math.random() * 5 + "s";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.opacity = Math.random() * 0.5 + 0.2;
    fondo.appendChild(heart);
  }
}

// Siguiente pantalla
function siguientePantalla() {
  const nombre1 = document.getElementById("nombre1").value;
  const nombre2 = document.getElementById("nombre2").value;
  const fechaInicio = document.getElementById("fecha-inicio").value;

  if (nombre1 && nombre2 && fechaInicio) {
    document.getElementById("pantalla1").classList.add("oculto");
    document.getElementById("pantalla2").classList.remove("oculto");
  } else {
    alert("💝 Por favor, llena todos los datos para continuar 💝");
  }
}

// ELIMINADA la función moverBoton - REEMPLAZADA por desactivarBotonNo

// NUEVA FUNCIÓN: Botón No se desactiva al hacer clic
function desactivarBotonNo() {
  intentosNo++;

  const btnNo = document.getElementById("btnNo");
  const btnSi = document.querySelector(".btn-si");

  // Mensajes románticos según el número de intentos
  const mensajes = [
    "💖 ¿Estás segura? ¡El amor nos espera! 💖",
    "💘 ¡Cada intento me hace quererte más! 💘",
    "💕 No hay escape... ¡estamos destinados! 💕",
    "✨ Tu corazón dice que sí, lo sé ✨",
    "🌹 ¿Por qué no pruebas el botón SÍ? 🌹",
    "💗 ¡El amor siempre gana! 💗",
    "🎵 Mi corazón late por ti 🎵",
    "💝 ¡Solo un SÍ cambiará todo! 💝",
    "🌟 Eres la persona que siempre soñé 🌟",
    "💞 ¡No puedo imaginar mi vida sin ti! 💞",
  ];

  // Seleccionar mensaje basado en el número de intentos
  const mensajeIndex = Math.min(intentosNo - 1, mensajes.length - 1);

  // Crear y mostrar mensaje flotante
  mostrarMensajeTemporal(mensajes[mensajeIndex]);

  // Desactivar el botón
  btnNo.disabled = true;
  btnNo.style.opacity = "0.6";
  btnNo.style.cursor = "not-allowed";
  btnNo.style.transform = "scale(0.95)";

  // Animar el botón SÍ para llamar la atención
  btnSi.style.animation = "pulse 1s ease-in-out 3";

  // Después de 2 segundos, reactivar el botón (hasta 5 intentos)
  setTimeout(() => {
    if (intentosNo < 5) {
      btnNo.disabled = false;
      btnNo.style.opacity = "1";
      btnNo.style.cursor = "pointer";
      btnNo.style.transform = "scale(1)";
    } else {
      // Después de 5 intentos, el botón se queda desactivado permanentemente
      btnNo.style.opacity = "0.4";
      btnNo.style.cursor = "not-allowed";
      mostrarMensajeTemporal(
        "💘 ¡El destino ya decidió! Solo queda el SÍ 💘",
        3000
      );

      // Hacer que el botón SÍ sea más grande y atractivo
      btnSi.style.transform = "scale(1.2)";
      btnSi.style.boxShadow = "0 0 30px rgba(255, 107, 107, 0.8)";
      btnSi.style.transition = "all 0.5s ease";
    }
  }, 2000);
}

// NUEVA FUNCIÓN: Mostrar mensajes temporales
function mostrarMensajeTemporal(texto, duracion = 2000) {
  const mensaje = document.createElement("div");
  mensaje.style.position = "fixed";
  mensaje.style.top = "20px";
  mensaje.style.left = "50%";
  mensaje.style.transform = "translateX(-50%)";
  mensaje.style.backgroundColor = "#ff6b6b";
  mensaje.style.color = "white";
  mensaje.style.padding = "15px 30px";
  mensaje.style.borderRadius = "50px";
  mensaje.style.fontWeight = "bold";
  mensaje.style.zIndex = "1000";
  mensaje.style.boxShadow = "0 5px 25px rgba(255, 75, 75, 0.5)";
  mensaje.style.fontSize = "1.2em";
  mensaje.style.border = "2px solid white";
  mensaje.style.animation = "slideDown 0.5s ease";
  mensaje.textContent = texto;

  document.body.appendChild(mensaje);

  setTimeout(() => {
    mensaje.style.animation = "slideUp 0.5s ease";
    setTimeout(() => {
      mensaje.remove();
    }, 500);
  }, duracion);
}

// Decir Sí
function decirSi() {
  const nombre1 = document.getElementById("nombre1").value;
  const nombre2 = document.getElementById("nombre2").value;
  const fechaInicio = document.getElementById("fecha-inicio").value;

  document.getElementById(
    "mensaje-pareja"
  ).innerHTML = `💕 ${nombre1} y ${nombre2} 💕<br><span style="font-size: 0.7em;">¡Su historia de amor continúa!</span>`;

  document.getElementById("pantalla2").classList.add("oculto");
  document.getElementById("pantalla3").classList.remove("oculto");

  // Resetear contador de intentos
  intentosNo = 0;

  // Resetear botón No
  const btnNo = document.getElementById("btnNo");
  const btnSi = document.querySelector(".btn-si");

  if (btnNo) {
    btnNo.disabled = false;
    btnNo.style.opacity = "1";
    btnNo.style.cursor = "pointer";
    btnNo.style.transform = "scale(1)";
    btnNo.style.position = "relative";
  }

  if (btnSi) {
    btnSi.style.transform = "scale(1)";
    btnSi.style.boxShadow = "0 5px 15px rgba(212, 63, 63, 0.4)";
    btnSi.style.animation = "none";
  }

  // Crear lluvia de corazones
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      crearCorazonVolador();
    }, i * 50);
  }

  // Iniciar reloj
  if (intervaloReloj) clearInterval(intervaloReloj);
  iniciarReloj(fechaInicio);
}

// Crear corazón volador
function crearCorazonVolador() {
  const corazon = document.createElement("div");
  corazon.className = "corazon-flotante";
  corazon.innerHTML = "❤️";
  corazon.style.left = Math.random() * 100 + "%";
  corazon.style.top = "50%";
  corazon.style.fontSize = Math.random() * 30 + 20 + "px";
  corazon.style.animation = `flotarCorazon ${
    Math.random() * 2 + 2
  }s ease-out forwards`;

  document.body.appendChild(corazon);

  setTimeout(() => {
    corazon.remove();
  }, 4000);
}

// Iniciar reloj - VERSIÓN CORREGIDA
function iniciarReloj(fechaInicio) {
  const fechaInicial = new Date(fechaInicio);

  function actualizarTiempo() {
    const ahora = new Date();
    const diferencia = ahora - fechaInicial;

    // Cálculos base
    const segundos = Math.floor(diferencia / 1000);
    const minutos = Math.floor(segundos / 60);
    const horas = Math.floor(minutos / 60);
    const diasTotales = Math.floor(horas / 24);

    // Calcular años exactos (considerando años bisiestos)
    let años = 0;
    let fechaTemp = new Date(fechaInicial);

    while (fechaTemp <= ahora) {
      fechaTemp.setFullYear(fechaTemp.getFullYear() + 1);
      if (fechaTemp <= ahora) {
        años++;
      }
    }

    // Calcular días totales acumulados de TODOS los años
    let diasAcumulados = 0;
    fechaTemp = new Date(fechaInicial);

    for (let i = 0; i < años; i++) {
      const inicioAño = new Date(fechaTemp);
      const finAño = new Date(fechaTemp);
      finAño.setFullYear(finAño.getFullYear() + 1);

      // Días exactos de ese año (365 o 366)
      const diasEnAño = Math.floor(
        (finAño - inicioAño) / (1000 * 60 * 60 * 24)
      );
      diasAcumulados += diasEnAño;

      fechaTemp.setFullYear(fechaTemp.getFullYear() + 1);
    }

    // Días restantes del año actual
    const inicioAñoActual = new Date(fechaTemp);
    const diasEnAñoActual = Math.floor(
      (ahora - inicioAñoActual) / (1000 * 60 * 60 * 24)
    );
    diasAcumulados += diasEnAñoActual;

    // Horas, minutos y segundos restantes
    const horasResto = horas % 24;
    const minutosResto = minutos % 60;
    const segundosResto = segundos % 60;

    // Construir texto del tiempo
    let tiempoTexto = "";

    // Años
    if (años > 0) {
      tiempoTexto += `${años} ${años === 1 ? "año" : "años"} `;
    }

    // Días TOTALES
    if (diasAcumulados > 0) {
      tiempoTexto += `${diasAcumulados} ${
        diasAcumulados === 1 ? "día" : "días"
      } `;
    }

    // Horas
    if (horasResto > 0 || (años === 0 && diasAcumulados === 0)) {
      tiempoTexto += `${horasResto} ${horasResto === 1 ? "hora" : "horas"} `;
    }

    // Minutos
    if (
      minutosResto > 0 ||
      (años === 0 && diasAcumulados === 0 && horasResto === 0)
    ) {
      tiempoTexto += `${minutosResto} ${
        minutosResto === 1 ? "minuto" : "minutos"
      } `;
    }

    // Segundos
    tiempoTexto += `${segundosResto} ${
      segundosResto === 1 ? "segundo" : "segundos"
    }`;

    document.getElementById("tiempo-relacion").innerHTML = tiempoTexto;
  }

  actualizarTiempo();
  intervaloReloj = setInterval(actualizarTiempo, 1000);
}

// AGREGAR animaciones al CSS dinámicamente
const estiloAnimaciones = document.createElement("style");
estiloAnimaciones.textContent = `
  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translate(-50%, -20px);
    }
    to {
      opacity: 1;
      transform: translate(-50%, 0);
    }
  }
  
  @keyframes slideUp {
    from {
      opacity: 1;
      transform: translate(-50%, 0);
    }
    to {
      opacity: 0;
      transform: translate(-50%, -20px);
    }
  }
  
  .btn-no:disabled {
    background: linear-gradient(135deg, #c0c0c0, #909090) !important;
    cursor: not-allowed !important;
    transform: scale(0.95) !important;
    opacity: 0.6 !important;
  }
`;
document.head.appendChild(estiloAnimaciones);
