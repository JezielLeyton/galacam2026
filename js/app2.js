const lista = document.getElementById("listaPrograma");
const modalTitulo = document.getElementById("modalTitulo");
const modalContenido = document.getElementById("modalContenido");
const modalImagen = document.getElementById("modalImagen");
const modal = document.getElementById("modalPresentacion");
let elementoActivo;

document.getElementById("cerrarModal").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});
modal.addEventListener("close", () => elementoActivo?.focus());

presentaciones.forEach((presentacion, index) => {
  const elemento = document.createElement("li");
  elemento.className = "p-0 border-0 bg-transparent";
  elemento.innerHTML = `
    <button class="list-group-item program-entry" type="button" data-index="${index}" aria-haspopup="dialog" aria-controls="modalPresentacion">
      <div class="row align-items-center">
        <div class="col-2 col-md-1 text-center text-warning fw-bold border-end border-white numero"></div>
        <div class="col-10 col-md-11">
          <p class="fw-bold text-warning mb-1"></p>
          <small class="program-summary d-block"></small>
          <small class="text-muted d-block mt-1">Ver detalles</small>
        </div>
      </div>
    </button>
  `;
  elemento.querySelector(".numero").textContent = presentacion.numero;
  elemento.querySelector("p").textContent = presentacion.titulo;
  elemento.querySelector(".program-summary").textContent = crearResumen(presentacion);
  lista.append(elemento);
});

function crearResumen(presentacion) {
  if (!presentacion.temas?.length) return presentacion.descripcion || "Más información";

  const { nombre, autor } = presentacion.temas[0];
  const primeraPieza = autor ? `${nombre} — ${autor}` : nombre;
  const piezasRestantes = presentacion.temas.length - 1;
  if (piezasRestantes === 0) return primeraPieza;

  const etiqueta = piezasRestantes === 1 ? "pieza más" : "piezas más";
  return `${primeraPieza} · y ${piezasRestantes} ${etiqueta}`;
}

lista.addEventListener("click", event => {
  const elemento = event.target.closest("button[data-index]");
  if (!elemento) return;

  const presentacion = presentaciones[Number(elemento.dataset.index)];
  elementoActivo = elemento;
  modalTitulo.textContent = presentacion.titulo;
  modalContenido.replaceChildren();

  if (presentacion.participantes?.length) {
    agregarLista("Participantes", presentacion.participantes);
  }
  if (presentacion.temas?.length) {
    const listaTemas = document.createElement("ul");
    presentacion.temas.forEach(tema => {
      const item = document.createElement("li");
      const nombre = document.createElement("strong");
      nombre.textContent = tema.nombre;
      item.append(nombre, ` - ${tema.autor}`);
      listaTemas.append(item);
    });
    agregarSeccion("Temas", listaTemas);
  }
  if (presentacion.descripcion) {
    const descripcion = document.createElement("p");
    descripcion.textContent = presentacion.descripcion;
    modalContenido.append(descripcion);
  }

  if (presentacion.imagen) {
    modalImagen.src = presentacion.imagen;
    modalImagen.alt = presentacion.titulo;
    modalImagen.classList.remove("d-none");
  } else {
    modalImagen.removeAttribute("src");
    modalImagen.classList.add("d-none");
  }
  modal.showModal();
});

function agregarLista(titulo, elementos) {
  const listaElementos = document.createElement("ul");
  elementos.forEach(texto => {
    const item = document.createElement("li");
    item.textContent = texto;
    listaElementos.append(item);
  });
  agregarSeccion(titulo, listaElementos);
}

function agregarSeccion(titulo, contenido) {
  const encabezado = document.createElement("h3");
  encabezado.className = "h6 mt-3";
  encabezado.textContent = titulo;
  modalContenido.append(encabezado, contenido);
}

// 19:00 en Arica; Chile continental estará en UTC-3 en esa fecha.
const fechaGala = Date.parse("2026-12-19T19:00:00-03:00");
const dosDigitos = valor => String(valor).padStart(2, "0");
let proximaActualizacion;

function actualizarCuenta() {
  window.clearTimeout(proximaActualizacion);
  const diferencia = fechaGala - Date.now();
  const mensaje = document.getElementById("mensajeCuenta");
  const contador = document.getElementById("cuentaRegresiva");

  if (diferencia <= 0) {
    contador.classList.add("d-none");
    mensaje.textContent = diferencia > -3 * 60 * 60 * 1000
      ? "¡La gala está comenzando! Bienvenidos."
      : "La Gala Artística de Música Docta ya se realizó. Gracias por acompañarnos.";
    return;
  }

  contador.classList.remove("d-none");
  mensaje.textContent = "Nos vemos en el auditorio.";
  const totalSegundos = Math.floor(diferencia / 1000);
  document.getElementById("dias").textContent = Math.floor(totalSegundos / 86400);
  document.getElementById("horas").textContent = dosDigitos(Math.floor((totalSegundos % 86400) / 3600));
  document.getElementById("minutos").textContent = dosDigitos(Math.floor((totalSegundos % 3600) / 60));
  document.getElementById("segundos").textContent = dosDigitos(totalSegundos % 60);

  // Recalcular desde el reloj real evita acumular desfases entre actualizaciones.
  proximaActualizacion = window.setTimeout(actualizarCuenta, 1000);
}

actualizarCuenta();
document.addEventListener("visibilitychange", function () {
  if (!document.hidden) actualizarCuenta();
});
window.addEventListener("pageshow", actualizarCuenta);
window.addEventListener("focus", actualizarCuenta);
