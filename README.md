# 🎮 Tic Tac Toe (Tres en Raya)

Un proyecto educativo desarrollado para demostrar la lógica de estados, la manipulación del DOM y la interacción entre JavaScript y CSS en un entorno web.

## 🧠 La lógica del proyecto
El juego funciona a través de un flujo estructurado:

Estado del tablero: Utilizamos un array de 9 posiciones para controlar las jugadas, garantizando que cada celda solo se pueda ocupar una vez.

Manipulación del DOM: Cada vez que un jugador hace clic, el JavaScript altera el contenido (textContent) y añade una clase CSS (.x o .o) de forma dinámica.

Detección de victoria: Verificamos constantemente el estado del tablero comparándolo con una lista predefinida de combinaciones ganadoras.

## 🛠 Tecnologías utilizadas
HTML5: Estructura semántica del juego.

CSS3: Estilización, Grid Layout y animaciones (keyframes) para una experiencia visual fluida.

JavaScript: Lógica del juego, gestión de eventos y control de estado.

## 🚀 Cómo ejecutarlo
Clona este repositorio o descarga los archivos.

Asegúrate de que la estructura de carpetas sea la siguiente:

Plaintext
/proyecto
├── index.html
└──
    ├── css/style.css
    └── js/app.js
Abre el archivo index.html en tu navegador.

## 🎓 Consejos para alumnos
Si quieres elevar el nivel de este proyecto, intenta implementar estos retos:

Modo contra la IA: Crea una función que elija una posición aleatoria (o utiliza el algoritmo Minimax para un nivel avanzado).

Sistema de puntuación: Guarda los puntos de cada jugador y muéstralos en pantalla.

Persistencia: Utiliza localStorage para guardar el registro de victorias, incluso después de cerrar el navegador.

* Nota pedagógica: La mejor forma de aprender es experimentar. Abre la Consola de Desarrollador (F12), cambia los valores de las variables globales y observa cómo reacciona el juego en tiempo real.

Proyecto educativo de desarrollo Web - Barcelona 2026