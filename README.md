# Tic Tac Toe — Juego sencillo con IA

Este repositorio contiene un juego de Tic Tac Toe (Tres en raya). Ahora incluye la opción de jugar contra la computadora con tres niveles de dificultad:

- Fácil: la IA elige movimientos aleatorios.
- Medio: la IA busca ganar si puede, bloquea jugadas inmediatas del jugador, intenta tomar el centro o una esquina.
- Difícil: la IA usa Minimax para jugar perfectamente (imposible de vencer si juega primero o segundo correctamente).

Archivos:

- index.html — interfaz del juego y opciones (2 jugadores o vs computadora, selección de dificultad, quién empieza).
- style.css — estilos.
- script.js — lógica del juego y la IA.
- README.md — instrucciones.

Cómo jugar:

1. Abre `index.html` en tu navegador.
2. Selecciona "2 jugadores" o "vs Computadora". Si eliges vs Computadora, selecciona dificultad.
3. Escoge quién empieza (X u O). Si la computadora empieza, hará su movimiento automáticamente.

Notas:

- La dificultad "Difícil" usa Minimax, por lo que la computadora jugará de forma óptima.
- Si quieres que limite la profundidad del Minimax para hacerlo más "lento" o agregar niveles de dificultad más finos, puedo ajustarlo.

Siguientes mejoras posibles:

- Interfaz mejorada para móvil.
- Estadísticas (victorias/derrotas/empates) persistentes en localStorage.
- Animaciones y sonidos.

