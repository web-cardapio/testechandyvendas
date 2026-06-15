(function() {
    const statusDot = document.querySelector('.status-dot');
    const statusText = document.getElementById('statusText');
    
    function updateStatus() {
        const now = new Date();
        const day = now.getDay();
        const hour = now.getHours();
        const isOpen = (day >= 1 && day <= 5 && hour >= 8 && hour < 17);
        
        if (statusDot && statusText) {
            if (isOpen) {
                statusDot.style.background = '#10b981';
                statusDot.style.animation = 'pulse 1.5s infinite';
                statusText.textContent = 'Aberto agora • Atendimento em andamento';
                statusText.style.color = '#10b981';
            } else {
                statusDot.style.background = '#ef4444';
                statusDot.style.animation = 'none';
                statusText.textContent = 'Fechado • Abre segunda às 08:00';
                statusText.style.color = '#ef4444';
            }
        }
    }
    
    updateStatus();
    setInterval(updateStatus, 60000);
    
    const form = document.getElementById('scheduleForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nome = document.getElementById('nome')?.value.trim();
            const telefone = document.getElementById('telefone')?.value.trim();
            const servico = document.getElementById('servico')?.value;
            const data = document.getElementById('data')?.value;
            const horario = document.getElementById('horario')?.value;
            const obs = document.getElementById('obs')?.value;
            
            if (!nome || !telefone) {
                alert('Preencha seu nome e telefone');
                return;
            }
            
            const msg = `*NOVO AGENDAMENTO*%0A%0A` +
                `*Nome:* ${nome}%0A` +
                `*Telefone:* ${telefone}%0A` +
                `*Serviço:* ${servico || 'Não informado'}%0A` +
                `*Data:* ${data || 'A definir'}%0A` +
                `*Horário:* ${horario || 'A definir'}%0A` +
                `*Obs:* ${obs || 'Nenhuma'}%0A%0A` +
                `_Via site_`;
            
            window.open(`https://wa.me/5581988581802?text=${msg}`, '_blank');
            form.reset();
            alert('Agendamento enviado! Entraremos em contato.');
        });
    }
    
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.querySelector('.nav');
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
            if (nav.style.display === 'flex') {
                nav.style.flexDirection = 'column';
                nav.style.position = 'absolute';
                nav.style.top = '80px';
                nav.style.left = '0';
                nav.style.right = '0';
                nav.style.background = 'white';
                nav.style.padding = '20px';
                nav.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
            }
        });
    }
    
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && nav) {
            nav.style.display = '';
            nav.style.flexDirection = '';
            nav.style.position = '';
            nav.style.padding = '';
        }
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    document.querySelectorAll('.service-item, .testimonial-card, .feature').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.5s ease';
        observer.observe(el);
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    console.log('Chandy AR Service - Site pronto!');
})();