document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Lógica del Menú Hamburguesa
    const menuToggle = document.getElementById('menu-toggle');
    const navEnlaces = document.getElementById('nav-enlaces');

    if (menuToggle && navEnlaces) {
        menuToggle.addEventListener('click', function() {
            navEnlaces.classList.toggle('visible');
        });
    }

    // 2. Lógica del Contador de Cuenta Regresiva
    const eventDate = new Date("Oct 23, 2025 10:00:00").getTime();
    const countdownContainer = document.getElementById("countdown");
    const diasElement = document.getElementById("dias");
    const horasElement = document.getElementById("horas");
    const minutosElement = document.getElementById("minutos");
    const segundosElement = document.getElementById("segundos");

    const updateCountdown = () => {
        if (!countdownContainer || !diasElement || !horasElement || !minutosElement || !segundosElement) return; 

        const now = new Date().getTime();
        const distance = eventDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000); 

        if (distance > 0) {
            diasElement.innerHTML = days.toString().padStart(2, '0');
            horasElement.innerHTML = hours.toString().padStart(2, '0');
            minutosElement.innerHTML = minutes.toString().padStart(2, '0');
            segundosElement.innerHTML = seconds.toString().padStart(2, '0');
            
        } else {
            clearInterval(countdownFunction);
            countdownContainer.innerHTML = "<span class='valor-tiempo'>¡EVENTO EN CURSO!</span>";
            countdownContainer.style.display = "block";
            countdownContainer.style.textAlign = "center";
            countdownContainer.style.border = "none";
        }
    };

    if(countdownContainer) {
        updateCountdown();
        const countdownFunction = setInterval(updateCountdown, 1000);
    }
    
    // 3. Lógica del Acordeón para FAQ
    const faqItems = document.querySelectorAll('.faq-pregunta');
    
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const respuesta = item.nextElementSibling;
            
            // Cierra todos los demás
            document.querySelectorAll('.faq-pregunta.active').forEach(activeItem => {
                if (activeItem !== item) {
                    activeItem.classList.remove('active');
                    activeItem.nextElementSibling.style.maxHeight = null;
                }
            });
            
            // Abre o cierra el actual
            item.classList.toggle('active');
            if (respuesta.style.maxHeight) {
                respuesta.style.maxHeight = null;
            } else {
                respuesta.style.maxHeight = respuesta.scrollHeight + "px";
            }
        });
    });
});