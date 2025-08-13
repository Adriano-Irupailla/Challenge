document.addEventListener('DOMContentLoaded', () => {

    const inputNumero = document.getElementById('numero-intento');
    const btnAdivinar = document.getElementById('adivinar-btn');
    const btnNuevoJuego = document.getElementById('nuevo-juego-btn');
    const pMensaje = document.getElementById('mensaje');

    let numeroSecreto;
    let juegoActivo;
    let numeroDeIntentos;

    function iniciarJuego() {
        numeroSecreto = Math.floor(Math.random() * 10) + 1;
        juegoActivo = true;
        numeroDeIntentos = 0;

        pMensaje.textContent = '';
        pMensaje.className = 'mensaje'; 
        inputNumero.value = '';
        inputNumero.disabled = false;
        btnAdivinar.disabled = false;
        inputNumero.focus();
    }

    function verificarIntento() {
        if (!juegoActivo) return;

        const intento = parseInt(inputNumero.value);

        if (isNaN(intento) || intento < 1 || intento > 10) {
            pMensaje.textContent = 'Por favor, ingresa un número válido del 1 al 10.';
            pMensaje.className = 'mensaje error';
            return;
        }

        numeroDeIntentos++;

        if (intento === numeroSecreto) {
            const textoIntentos = (numeroDeIntentos === 1) ? 'intento' : 'intentos';
            pMensaje.textContent = `¡Felicidades! 🎉 Adivinaste en ${numeroDeIntentos} ${textoIntentos}.`;
            pMensaje.className = 'mensaje exito';
            juegoActivo = false;
            inputNumero.disabled = true;
            btnAdivinar.disabled = true;
        } else if (intento < numeroSecreto) {
            pMensaje.textContent = 'El número secreto es MÁS ALTO. ⬆️';
            pMensaje.className = 'mensaje error';
        } else {
            pMensaje.textContent = 'El número secreto es MÁS BAJO. ⬇️';
            pMensaje.className = 'mensaje error';
        }
        
        inputNumero.focus();
        inputNumero.select();
    }

    btnAdivinar.addEventListener('click', verificarIntento);

    inputNumero.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            verificarIntento();
        }
    });

    btnNuevoJuego.addEventListener('click', iniciarJuego);

    iniciarJuego();
});