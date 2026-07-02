document.addEventListener('DOMContentLoaded', () => {

    // 1. Header Dinâmico
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) {
            nav.style.padding = '18px 0';
            nav.style.boxShadow = '0 10px 40px rgba(0,0,0,0.05)';
        } else {
            nav.style.padding = '25px 0';
            nav.style.boxShadow = 'none';
        }
    });

    // 2. Lógica do Accordion (Orientação)
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const body = header.nextElementSibling;
            const icon = header.querySelector('i');
            
            // Fecha outros abertos
            document.querySelectorAll('.accordion-body').forEach(otherBody => {
                if (otherBody !== body) {
                    otherBody.style.maxHeight = null;
                    otherBody.previousElementSibling.querySelector('i').className = 'fa-solid fa-plus';
                }
            });

            // Abre/Fecha o atual
            if (body.style.maxHeight) {
                body.style.maxHeight = null;
                icon.className = 'fa-solid fa-plus';
            } else {
                body.style.maxHeight = body.scrollHeight + "px";
                icon.className = 'fa-solid fa-minus';
            }
        });
    });

    // 3. Animações de Reveal (Aparecer ao Rolar)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-up, .animate-pop, .animate-fade, .animate-left, .animate-right').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 1s cubic-bezier(0.19, 1, 0.22, 1)';
        observer.observe(el);
    });
});