// ==========================================================================
// PORTAFOLIO MATÍAS PULGAR SALINAS — CYBER-GEEK & LIVE SHOWCASE ENGINE
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. CONTROL DE TEMA (CYBER DARK POR DEFECTO / CELESTE CLARO)
    // ----------------------------------------------------
    const themeToggleBtn = document.getElementById('themeToggle');
    const body = document.body;

    const savedTheme = localStorage.getItem('mpulgar_cyber_theme');
    body.className = savedTheme || 'dark-theme';

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDark = body.classList.contains('dark-theme');
            const newTheme = isDark ? 'light-theme' : 'dark-theme';
            body.className = newTheme;
            localStorage.setItem('mpulgar_cyber_theme', newTheme);
        });
    }

    // ----------------------------------------------------
    // 2. MENÚ MÓVIL (HAMBURGUESA)
    // ----------------------------------------------------
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ----------------------------------------------------
    // 3. TABS DE LA CONSOLA / IDE GEEK & TERMINAL INTERACTIVA
    // ----------------------------------------------------
    const ideTabs = document.querySelectorAll('.ide-tab');
    const idePanes = {
        terminal: document.getElementById('pane-terminal'),
        ts: document.getElementById('pane-ts'),
        yaml: document.getElementById('pane-yaml')
    };

    ideTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            ideTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const target = tab.getAttribute('data-tab');
            Object.keys(idePanes).forEach(key => {
                if (idePanes[key]) {
                    idePanes[key].classList.toggle('active', key === target);
                }
            });
        });
    });

    const terminalOutput = document.getElementById('terminalOutput');
    const terminalForm = document.getElementById('terminalForm');
    const terminalInput = document.getElementById('terminalInput');
    const termChips = document.querySelectorAll('.term-chip');

    function runTerminalCommand(rawCmd) {
        if (!terminalOutput) return;
        const cmd = rawCmd.trim().toLowerCase();

        if (cmd === 'clear') {
            terminalOutput.innerHTML = '<div class="term-line term-hint">// Consola limpia. Escribe help, proyectos, certs, skills o contacto.</div>';
            return;
        }

        const cmdLine = document.createElement('div');
        cmdLine.className = 'term-line';
        cmdLine.innerHTML = `<span class="term-prompt">matias@node:~$</span> <span class="term-cmd">${rawCmd}</span>`;
        terminalOutput.appendChild(cmdLine);

        const resp = document.createElement('div');
        resp.className = 'term-line';

        if (cmd.includes('proyecto') || cmd === 'ls') {
            resp.innerHTML = `
                <div>[1] <strong style="color:#a3e635">Mercado del Condominio</strong> &rarr; ventas.pulgarmatias8.workers.dev</div>
                <div>[2] <strong style="color:#facc15">Galería Lagazio</strong> &rarr; galeria.pulgarmatias8.workers.dev</div>
                <div>[3] <strong style="color:#fb923c">Ingeniería Integral SpA</strong> &rarr; metales-publicidad.vercel.app</div>
                <div>[4] <strong style="color:#34d399">KROMO SPA (Limpieza &amp; Admin)</strong> &rarr; pag-web-eta.vercel.app</div>
                <div>[5] <strong style="color:#fb7185">Sistema PyMEs</strong> &rarr; sistema-pymes-peach.vercel.app</div>
                <div>[6] <strong style="color:#38bdf8">Control de Asistencia</strong> &rarr; control-asistencia-beta-hazel.vercel.app</div>
                <div>[7] <strong style="color:#c084fc">CV ATS Android App</strong> &rarr; github.com/TheGrone/cvats</div>
                <div>[8] <strong style="color:#38bdf8">RHEL &amp; Ansible Automation</strong> &rarr; Playbooks &amp; Hardening</div>
                <div>[9] <strong style="color:#fb7185">OpenShift &amp; Virtualization</strong> &rarr; Clústeres &amp; Docker</div>
            `;
        } else if (cmd.includes('cert')) {
            resp.innerHTML = `
                <div>&bull; Red Hat OpenShift Admin II &amp; III (DO280 / DO380)</div>
                <div>&bull; Red Hat OpenShift Virtualization (DO316)</div>
                <div>&bull; RHEL Automation with Ansible (RH294)</div>
                <div>&bull; Red Hat System Administration I &amp; II (RH124 / RH134)</div>
                <div>&bull; Ingeniero en Informática — Duoc UC</div>
            `;
        } else if (cmd.includes('skill') || cmd.includes('stack')) {
            resp.innerHTML = `<div>Frontend: React, Next.js, TypeScript, Angular, Expo | Backend: Python, FastAPI, Spring Boot, PostgreSQL | DevOps: OpenShift, Ansible, Docker, Cloudflare Workers.</div>`;
        } else if (cmd.includes('contact')) {
            resp.innerHTML = `<div>Email: pulgarmatias8@gmail.com | WhatsApp: +56 9 7726 2607 | Ubicación: Viña del Mar, Chile.</div>`;
        } else {
            resp.innerHTML = `<div>Comandos disponibles: <span style="color:#38bdf8">proyectos</span>, <span style="color:#38bdf8">certs</span>, <span style="color:#38bdf8">skills</span>, <span style="color:#38bdf8">contacto</span>, <span style="color:#38bdf8">clear</span></div>`;
        }

        terminalOutput.appendChild(resp);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    termChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const cmd = chip.getAttribute('data-cmd');
            if (cmd) runTerminalCommand(cmd);
        });
    });

    if (terminalForm && terminalInput) {
        terminalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = terminalInput.value.trim();
            if (!val) return;
            terminalInput.value = '';
            runTerminalCommand(val);
        });
    }

    // ----------------------------------------------------
    // 4. FILTRADO DE PROYECTOS & ACORDEÓN "CONOCE EL PROYECTO"
    // ----------------------------------------------------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const showcaseCards = document.querySelectorAll('.showcase-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filterValue = btn.getAttribute('data-filter');

            showcaseCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    document.querySelectorAll('.accordion-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const parent = trigger.closest('.project-accordion');
            if (!parent) return;
            const isOpen = parent.classList.toggle('open');
            trigger.setAttribute('aria-expanded', String(isOpen));
        });
    });

    // ----------------------------------------------------
    // 5. CARGA BAJO DEMANDA DE IFRAMES & MODAL DE PREVISUALIZACIÓN
    // ----------------------------------------------------
    document.querySelectorAll('.btn-load-live').forEach(btn => {
        btn.addEventListener('click', () => {
            const url = btn.getAttribute('data-live-url');
            const title = btn.getAttribute('data-live-title') || 'Vista en vivo';
            const viewport = btn.closest('.browser-viewport');
            if (!url || !viewport) return;

            if (!viewport.querySelector('.live-preview-iframe')) {
                const iframe = document.createElement('iframe');
                iframe.src = url;
                iframe.title = title;
                iframe.className = 'live-preview-iframe';
                iframe.loading = 'lazy';
                iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
                viewport.appendChild(iframe);
            }
            btn.remove();
        });
    });

    const previewModal = document.getElementById('previewModal');
    const previewModalTitle = document.getElementById('previewModalTitle');
    const previewModalIframe = document.getElementById('previewModalIframe');
    const previewModalExternalLink = document.getElementById('previewModalExternalLink');
    const closePreviewModalBtn = document.getElementById('closePreviewModalBtn');
    const previewModalBackdrop = document.getElementById('previewModalBackdrop');

    function openPreviewModal(url, title) {
        if (!previewModal || !previewModalIframe) return;
        previewModalIframe.src = url;
        if (previewModalTitle) previewModalTitle.textContent = title || 'Vista Previa Interactiva';
        if (previewModalExternalLink) previewModalExternalLink.href = url;
        previewModal.classList.add('active');
        previewModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closePreviewModal() {
        if (!previewModal || !previewModalIframe) return;
        previewModal.classList.remove('active');
        previewModal.setAttribute('aria-hidden', 'true');
        previewModalIframe.src = 'about:blank';
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.btn-ampliar, .btn-trigger-preview').forEach(btn => {
        btn.addEventListener('click', () => {
            const url = btn.getAttribute('data-preview-url');
            const title = btn.getAttribute('data-preview-title');
            if (url) openPreviewModal(url, title);
        });
    });

    if (closePreviewModalBtn) closePreviewModalBtn.addEventListener('click', closePreviewModal);
    if (previewModalBackdrop) previewModalBackdrop.addEventListener('click', closePreviewModal);

    // ----------------------------------------------------
    // 6. MODAL DEL CURRÍCULUM VITAE (CV)
    // ----------------------------------------------------
    const openCvBtn = document.getElementById('openCvModalBtn');
    const closeCvBtn = document.getElementById('closeCvModalBtn');
    const cvModalCloseBackdrop = document.getElementById('cvModalCloseBackdrop');
    const cvModal = document.getElementById('cvModal');

    function openCvModal() {
        if (!cvModal) return;
        cvModal.classList.add('active');
        cvModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeCvModal() {
        if (!cvModal) return;
        cvModal.classList.remove('active');
        cvModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (openCvBtn) openCvBtn.addEventListener('click', openCvModal);
    if (closeCvBtn) closeCvBtn.addEventListener('click', closeCvModal);
    if (cvModalCloseBackdrop) cvModalCloseBackdrop.addEventListener('click', closeCvModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (cvModal && cvModal.classList.contains('active')) closeCvModal();
            if (previewModal && previewModal.classList.contains('active')) closePreviewModal();
        }
    });

    // ----------------------------------------------------
    // 7. RESALTADO DE NAVEGACIÓN, BARRA DE PROGRESO & VOLVER ARRIBA
    // ----------------------------------------------------
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('backToTop');
    const scrollProgressBar = document.getElementById('scrollProgressBar');

    function updateScrollUI() {
        let currentSectionId = '';
        const scrollPosition = window.pageYOffset + 160;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });

        if (backToTopBtn) {
            backToTopBtn.classList.toggle('visible', window.scrollY > 300);
        }

        if (scrollProgressBar) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
            scrollProgressBar.style.width = `${progress}%`;
        }
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ----------------------------------------------------
    // 8. CHATBOT INTERACTIVO HACIA WHATSAPP
    // ----------------------------------------------------
    const WHATSAPP_NUMBER = '56977262607';
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotForm = document.getElementById('chatbotForm');
    const chatbotInput = document.getElementById('chatbotInput');
    const quickReplyBtns = document.querySelectorAll('.quick-reply-btn');

    function toggleChatbot(forceState) {
        if (!chatbotWindow) return;
        const isOpen = typeof forceState === 'boolean'
            ? forceState
            : !chatbotWindow.classList.contains('open');
        chatbotWindow.classList.toggle('open', isOpen);
        chatbotWindow.setAttribute('aria-hidden', String(!isOpen));
        if (isOpen && chatbotInput) {
            setTimeout(() => chatbotInput.focus(), 150);
        }
    }

    function appendMessageAndWhatsAppLink(userText) {
        if (!chatbotMessages) return;

        const userBubble = document.createElement('div');
        userBubble.className = 'chat-msg user-msg';
        userBubble.textContent = userText;
        chatbotMessages.appendChild(userBubble);

        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(userText)}`;

        const botBubble = document.createElement('div');
        botBubble.className = 'chat-msg bot-msg';
        botBubble.innerHTML = `¡Perfecto! Haz clic en el botón para continuar esta conversación directamente en el WhatsApp de Matías:<br><a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="whatsapp-action-link">Abrir WhatsApp &rarr;</a>`;
        chatbotMessages.appendChild(botBubble);

        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    if (chatbotToggle) chatbotToggle.addEventListener('click', () => toggleChatbot());
    if (chatbotClose) chatbotClose.addEventListener('click', () => toggleChatbot(false));

    quickReplyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const msg = btn.getAttribute('data-msg');
            if (msg) appendMessageAndWhatsAppLink(msg);
        });
    });

    if (chatbotForm && chatbotInput) {
        chatbotForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = chatbotInput.value.trim();
            if (!text) return;
            chatbotInput.value = '';
            appendMessageAndWhatsAppLink(text);
        });
    }
});
