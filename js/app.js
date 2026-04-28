/**
 * Lógica del juego Tic Tac Toe
 * Seguir los principios de Clean Code para facilitar el mantenimiento.
 */

const tablero = ["", "", "", "", "", "", "", "", ""];
let jugadorActual = "X";
let juegoActivo = true;

const celdas = document.querySelectorAll(".celda");
const botonReiniciar = document.getElementById("reiniciar");
const textoResultado = document.getElementById("resultado");
const turno = document.getElementById("turno");

const combinacionesGanadoras = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

// Inicialización de eventos
celdas.forEach((celda, index) => {
    celda.addEventListener("click", () => manejarClick(index, celda));
});

/**
 * Maneja la interacción del jugador con el tablero.
 */
function manejarClick(index, celda) {
    if (tablero[index] !== "" || !juegoActivo) return;

    tablero[index] = jugadorActual;
    celda.textContent = jugadorActual;
    celda.classList.add(jugadorActual === "X" ? "x" : "o");

    if (verificarFinJuego()) return;

    cambiarTurno();
}

/**
 * Verifica condiciones de victoria o empate.
 */
function verificarFinJuego() {
    if (verificarGanador()) {
        textoResultado.textContent = `¡Jugador ${jugadorActual} gana!`;
        juegoActivo = false;
        return true;
    }
    if (tablero.every(celda => celda !== "")) {
        textoResultado.textContent = "¡Es un empate!";
        juegoActivo = false;
        return true;
    }
    return false;
}

function verificarGanador() {
    return combinacionesGanadoras.some(combinacion => 
        combinacion.every(index => tablero[index] === jugadorActual)
    );
}

function cambiarTurno() {
    jugadorActual = jugadorActual === "X" ? "O" : "X";
    turno.textContent = `Turno de ${jugadorActual}`;
}

botonReiniciar.addEventListener("click", () => {
    tablero.fill("");
    jugadorActual = "X";
    juegoActivo = true;
    textoResultado.textContent = "";
    turno.textContent = "Turno de X";
    
    celdas.forEach(celda => {
        celda.textContent = "";
        celda.classList.remove("x", "o");
    });
});