
const contenedorPetalos = document.getElementById("petalos");

if (contenedorPetalos) {

    function crearPetalo() {

        const petalo = document.createElement("span");

        petalo.classList.add("petalo");

        // Flores, pétalos y corazones
        const flores = ["✿", "❀", "🌸", "♡", "❁", "✾"];

        petalo.textContent =
            flores[Math.floor(Math.random() * flores.length)];

        // Posición horizontal aleatoria
        petalo.style.left = Math.random() * 100 + "vw";

        // Tamaños variados
        petalo.style.fontSize =
            (14 + Math.random() * 18) + "px";

        // Velocidad de caída
        petalo.style.animationDuration =
            (5 + Math.random() * 6) + "s";

        // Movimiento horizontal
        petalo.style.marginLeft =
            (Math.random() * 30 - 15) + "px";

        contenedorPetalos.appendChild(petalo);

        // Eliminar después de caer
        setTimeout(() => {
            petalo.remove();
        }, 11000);
    }

    // Crear una lluvia inicial
    for (let i = 0; i < 25; i++) {
        setTimeout(crearPetalo, i * 120);
    }

    // Crear pétalos constantemente
    setInterval(crearPetalo, 180);
}
