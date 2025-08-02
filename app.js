// Constantes para los IDs de elementos
const ELEMENTOS = {
  INPUT_AMIGO: "amigo",
  LISTA_AMIGOS: "listaAmigos",
  RESULTADO: "resultado",
};

// Constantes para mensajes
const MENSAJES = {
  NOMBRE_INVALIDO: "Por favor, ingresa un nombre válido.",
  LISTA_VACIA: "Debes agregar al menos un amigo antes de sortear.",
  RESULTADO_SORTEO: "El amigo secreto sorteado es:",
};

/**
 * Agrega un nuevo amigo a la lista
 * Valida que el nombre no esté vacío antes de agregarlo
 */
function agregarAmigo() {
  const inputAmigo = document.getElementById(ELEMENTOS.INPUT_AMIGO);
  const nombreAmigo = inputAmigo.value.trim();

  // Validar que el nombre no esté vacío
  if (!nombreAmigo) {
    alert(MENSAJES.NOMBRE_INVALIDO);
    inputAmigo.focus();
    return;
  }

  // Crear y agregar el nuevo elemento a la lista
  const listaAmigos = document.getElementById(ELEMENTOS.LISTA_AMIGOS);
  const nuevoAmigo = crearElementoAmigo(nombreAmigo);
  listaAmigos.appendChild(nuevoAmigo);

  // Limpiar el input y enfocar para la siguiente entrada
  inputAmigo.value = "";
  inputAmigo.focus();
}

/**
 * Crea un elemento li para un amigo
 * @param {string} nombre - El nombre del amigo
 * @returns {HTMLElement} - Elemento li creado
 */
function crearElementoAmigo(nombre) {
  const elemento = document.createElement("li");
  elemento.textContent = nombre;
  elemento.classList.add("amigo-item");
  return elemento;
}

/**
 * Sortea un amigo secreto de la lista
 * Valida que haya amigos en la lista antes de sortear
 */
function sortearAmigo() {
  const listaAmigos = document.getElementById(ELEMENTOS.LISTA_AMIGOS);
  const amigos = Array.from(listaAmigos.getElementsByTagName("li"));

  // Validar que hay amigos en la lista
  if (amigos.length === 0) {
    alert(MENSAJES.LISTA_VACIA);
    return;
  }

  // Seleccionar amigo aleatorio
  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
  const amigoSeleccionado = amigos[indiceAleatorio];

  // Mostrar resultado
  mostrarResultado(amigoSeleccionado.textContent);

  // Resaltar el amigo seleccionado
  resaltarAmigoSeleccionado(amigoSeleccionado);

  // Limpiar la lista para un nuevo sorteo
  limpiarLista();
}

/**
 * Muestra el resultado del sorteo
 * @param {string} nombreAmigo - El nombre del amigo sorteado
 */
function mostrarResultado(nombreAmigo) {
  const resultado = document.getElementById(ELEMENTOS.RESULTADO);
  resultado.textContent = `${MENSAJES.RESULTADO_SORTEO} ${nombreAmigo}`;
  resultado.classList.add("resultado-visible");
}

/**
 * Resalta visualmente el amigo seleccionado
 * @param {HTMLElement} elemento - El elemento li del amigo seleccionado
 */
function resaltarAmigoSeleccionado(elemento) {
  elemento.classList.add("amigo-seleccionado");
}

/**
 * Limpia la lista de amigos para permitir un nuevo sorteo
 */
function limpiarLista() {
  const listaAmigos = document.getElementById(ELEMENTOS.LISTA_AMIGOS);
  listaAmigos.innerHTML = "";
}
