document.addEventListener("DOMContentLoaded", function () {
    const container = document.querySelector(".floating-circles");

    function createCircle() {
        const circle = document.createElement("div");
        circle.classList.add("circle");
        
        let size = Math.random() * 50 + 20; // Tamanho aleatório entre 20 e 70px
        let position = Math.random() * 100; // Posição horizontal aleatória
        let duration = Math.random() * 5 + 5; // Duração entre 5 e 10 segundos

        circle.style.width = `${size}px`;
        circle.style.height = `${size}px`;
        circle.style.left = `${position}%`;
        circle.style.animationDuration = `${duration}s`;

        container.appendChild(circle);

        setTimeout(() => {
            circle.remove(); // Remove o círculo após a animação
        }, duration * 1000);
    }

    setInterval(createCircle, 1000); // Adiciona um círculo a cada segundo
});