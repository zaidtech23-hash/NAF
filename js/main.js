/* ===================================
   MAIN.JS - Todas as bibliotecas configuradas
   =================================== */

// ===================================
// 1. Lenis Smooth Scroll Integration
// ===================================
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth inertia formula
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    infinite: false,
});

// Sync Lenis scroll with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// ===================================
// 2. Typed.js - Efeito de digitação
// ===================================
const typed = new Typed('#typed', {
    strings: [
        'CHANGE',
        'GROW',
        'BUILD',
        'WIN'
    ],
    typeSpeed: 80,        // velocidade de digitação (ms por letra)
    backSpeed: 60,        // velocidade de apagar (ms por letra)
    backDelay: 1500,      // tempo antes de apagar (ms)
    startDelay: 500,      // tempo antes de começar (ms)
    loop: true,           // repete infinitamente
    showCursor: true,     // mostra cursor |
    cursorChar: '|',      // caractere do cursor
});

// ===================================
// 3. GSAP - Animações de entrada
// ===================================

// Registra o plugin ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Animação da navbar ao carregar
gsap.from('.navbar', {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
});

// Animação do hero ao carregar
gsap.from('.hero-titulo', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.3,
    ease: 'power2.out',
});

gsap.from('.hero-subtitulo', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.5,
    ease: 'power2.out',
});

gsap.from('.hero-descricao', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.7,
    ease: 'power2.out',
});

gsap.from('.hero-botao', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.9,
    ease: 'power2.out',
});

// Animação dos cards com ScrollTrigger
// Animação dos cards com ScrollTrigger + compatibilidade com Tilt 3D
gsap.utils.toArray('.card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',   // quando o topo do card chega a 85% da tela
            toggleActions: 'play none none none',
        },
        y: 60,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.15,        // delay escalonado
        ease: 'power2.out',
        onComplete: () => {
            // Limpa o y do GSAP para não interferir no transform de Tilt 3D
            gsap.set(card, { clearProps: "y" });
        }
    });
});

// Animação dos stat-items com ScrollTrigger
gsap.utils.toArray('.stat-item').forEach((stat, i) => {
    gsap.from(stat, {
        scrollTrigger: {
            trigger: stat,
            start: 'top 85%',
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        delay: i * 0.1,
        ease: 'back.out(1.7)',
    });
});

// ===================================
// GSAP ScrollTrigger - Animações de Rolagem Customizadas
// ===================================

// 1. Parallax sutil dos elementos flutuantes do Hero
if (document.querySelector('.hero-bg-shapes')) {
    gsap.to('.shape-1', {
        y: 150,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    gsap.to('.shape-2', {
        y: -120,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    gsap.to('.shape-3', {
        y: 100,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });
}

// 2. Animação de Entrada - Seção SOBRE & VANTAGENS (Responsiva)
const mainMm = gsap.matchMedia();

// DESKTOP: Timelines sincronizadas por seção
mainMm.add("(min-width: 769px)", () => {
    if (document.querySelector('.sobre')) {
        const aboutTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.sobre',
                start: 'top 75%',
                toggleActions: 'play none none none'
            }
        });

        aboutTl.from('.sobre-media', {
            x: -80,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        })
        .from('.sobre-texto', {
            x: 80,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        }, '-=0.8')
        .from('.sobre-texto p, .sobre-texto .hero-botao', {
            y: 20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out'
        }, '-=0.6');
    }

    if (document.querySelector('.why-us')) {
        const whyUsTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.why-us',
                start: 'top 75%',
                toggleActions: 'play none none none'
            }
        });

        whyUsTl.from('.why-us-media', {
            x: 80,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        })
        .from('.why-us-content .subtitulo-secao, .why-us-content .section-titulo', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        }, '-=1')
        .from('.feature-item', {
            y: 40,
            opacity: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out'
        }, '-=0.6');
    }
});

// MOBILE: Gatilhos independentes para evitar atrasos ou cortes quando empilhado verticalmente
mainMm.add("(max-width: 768px)", () => {
    if (document.querySelector('.sobre')) {
        gsap.from('.sobre-media', {
            scrollTrigger: {
                trigger: '.sobre-media',
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });

        gsap.from('.sobre-texto', {
            scrollTrigger: {
                trigger: '.sobre-texto',
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });

        gsap.from('.sobre-texto p, .sobre-texto .hero-botao', {
            scrollTrigger: {
                trigger: '.sobre-texto',
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out'
        });
    }

    if (document.querySelector('.why-us')) {
        gsap.from('.why-us-content .subtitulo-secao, .why-us-content .section-titulo', {
            scrollTrigger: {
                trigger: '.why-us-content',
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        });

        gsap.from('.feature-item', {
            scrollTrigger: {
                trigger: '.features-list',
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out'
        });

        gsap.from('.why-us-media', {
            scrollTrigger: {
                trigger: '.why-us-media',
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
    }
});

// 4. Animação de Entrada - Seção CONTATO (Zoom In)
if (document.querySelector('.contato-container')) {
    gsap.from('.contato-container', {
        scrollTrigger: {
            trigger: '.contato',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        scale: 0.85,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.5)'
    });
}

// ===================================
// 4. Navbar - Efeito ao rolar
// ===================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = '12px 48px';
        navbar.style.background = 'rgba(10, 10, 20, 0.95)';
    } else {
        navbar.style.padding = '20px 48px';
        navbar.style.background = 'rgba(10, 10, 20, 0.8)';
    }
});

// ===================================
// 5. Smooth scroll nos links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetAttr = link.getAttribute('href');
        const target = document.querySelector(targetAttr);
        if (target) {
            lenis.scrollTo(targetAttr, {
                offset: 0,
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
        }
    });
});

// ===================================
// 6. Barra de Progresso de Rolagem (Removido)
// ===================================

// ===================================
// 7. Cursor Personalizado (Removido)
// ===================================

// ===================================
// 8. Fundo 3D Interativo (Three.js Particles)
// ===================================
const initThreeJSBackground = () => {
    const container = document.getElementById('hero-canvas');
    if (!container || typeof THREE === 'undefined') return;

    // Cenário, Câmera e Renderizador
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Geometria das Partículas
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 800;
    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);

    // Cores do site convertidas para Three.js (Amarelo, Laranja e Vermelho faísca)
    const color1 = new THREE.Color(0xFFC300); // primária
    const color2 = new THREE.Color(0xFF7A00); // secundária
    const color3 = new THREE.Color(0xFF3300); // acento

    for (let i = 0; i < particlesCount * 3; i += 3) {
        // Posições espaciais aleatórias
        posArray[i] = (Math.random() - 0.5) * 8;     // X
        posArray[i + 1] = (Math.random() - 0.5) * 6; // Y
        posArray[i + 2] = (Math.random() - 0.5) * 6; // Z

        // Distribuição de cores
        const r = Math.random();
        let finalColor = color1;
        if (r > 0.66) finalColor = color2;
        else if (r > 0.33) finalColor = color3;

        colorArray[i] = finalColor.r;
        colorArray[i + 1] = finalColor.g;
        colorArray[i + 2] = finalColor.b;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    // Material brilhante com blend aditivo
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.035,
        vertexColors: true,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Parallax baseado no movimento do mouse
    let targetX = 0;
    let targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    window.addEventListener('mousemove', (event) => {
        targetX = (event.clientX - windowHalfX) * 0.0008;
        targetY = (event.clientY - windowHalfY) * 0.0008;
    });

    // Redimensionamento responsivo
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    // Loop de Animação
    const clock = new THREE.Clock();

    const animate = () => {
        const elapsedTime = clock.getElapsedTime();

        // Rotação suave do conjunto de partículas
        particlesMesh.rotation.y = elapsedTime * 0.04;
        particlesMesh.rotation.x = elapsedTime * 0.015;

        // Efeito magnético suave de parallax ao mouse
        particlesMesh.position.x += (targetX - particlesMesh.position.x) * 0.05;
        particlesMesh.position.y += (-targetY - particlesMesh.position.y) * 0.05;

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    };

    animate();
};

// ===================================
// 9. Efeito Tilt 3D nos Cards com Glare Dinâmico
// ===================================
const initCardsTilt = () => {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        // Injeta a div de glare dinamicamente
        const glare = document.createElement('div');
        glare.classList.add('card-glare');
        card.appendChild(glare);

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Rotação de no máximo 10 graus
            const rotateX = -(y - centerY) / (rect.height / 10);
            const rotateY = (x - centerX) / (rect.width / 10);

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
            
            // Define posições do glare no CSS
            card.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
            card.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);
        });

        card.addEventListener('mouseleave', () => {
            // Reseta a rotação com suavidade
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });
};

// ===================================
// 10. Botões Magnéticos com GSAP
// ===================================
const initMagneticButtons = () => {
    const magneticButtons = document.querySelectorAll('.hero-botao');
    
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Desloca sutilmente o botão em direção ao mouse
            gsap.to(btn, {
                x: x * 0.35,
                y: y * 0.35,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            // Retorna ao centro com efeito elástico premium
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });
};

// ===================================
// 11. Revelação de Títulos com GSAP ScrollTrigger
// ===================================
const initTitleReveals = () => {
    document.querySelectorAll('.section-titulo').forEach(title => {
        // Remove AOS para evitar conflito com GSAP
        title.removeAttribute('data-aos');
        
        const originalText = title.textContent.trim();
        title.innerHTML = `<span class="reveal-wrapper"><span class="reveal-content" style="display: inline-block;">${originalText}</span></span>`;
        
        const content = title.querySelector('.reveal-content');
        
        gsap.from(content, {
            scrollTrigger: {
                trigger: title,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: '100%',
            duration: 0.8,
            ease: 'power3.out'
        });
    });
};

// ===================================
// 12. Seção de Skills Premium (GSAP ScrollTrigger + Tabs)
// ===================================
const skillsData = {
    focus: [
        { label: "FORÇA", percentage: 95, detail: "Treinos voltados para hipertrofia e força máxima." },
        { label: "RESISTÊNCIA", percentage: 90, detail: "Aumento drástico do fôlego e capacidade cardio." },
        { label: "AGILIDADE", percentage: 85, detail: "Tempo de reação rápido e coordenação motora fina." },
        { label: "FLEXIBILIDADE", percentage: 80, detail: "Prevenção de lesões e amplitude ideal dos movimentos." }
    ],
    metrics: [
        { label: "COACHING", percentage: 98, detail: "Acompanhamento pessoal e técnico de excelência." },
        { label: "NUTRIÇÃO", percentage: 88, detail: "Planos alimentares focados em performance e saúde." },
        { label: "RECUPERAÇÃO", percentage: 85, detail: "Técnicas de regeneração e prevenção de fadiga." },
        { label: "MOTIVAÇÃO", percentage: 95, detail: "Metodologia mental para manter o foco inabalável." }
    ]
};

const initSkillsSection = () => {
    const tabs = document.querySelectorAll('.skills-tab');
    const cards = document.querySelectorAll('.skill-card-widget');
    if (!tabs.length || !cards.length) return;

    let currentTab = 'focus';

    const updateCardContent = (tabName) => {
        const data = skillsData[tabName];
        cards.forEach((card, index) => {
            const item = data[index];
            const label = card.querySelector('.skill-label');
            const detail = card.querySelector('.skill-detail');
            
            label.textContent = item.label;
            detail.textContent = item.detail;
        });
    };

    const animateCards = (tabName, triggerEl = null) => {
        const data = skillsData[tabName];
        
        cards.forEach((card, index) => {
            const item = data[index];
            const circle = card.querySelector('.circle-progress');
            const numSpan = card.querySelector('.skill-num');
            
            // Perímetro do círculo com r=50 é aproximadamente 314.159
            const targetOffset = 314.159 * (1 - item.percentage / 100);
            const counter = { val: triggerEl ? 0 : (parseFloat(numSpan.textContent) || 0) };

            if (triggerEl) {
                // Animação de entrada (ScrollTrigger inicial)
                gsap.fromTo(circle, 
                    { strokeDashoffset: 314.159 },
                    {
                        strokeDashoffset: targetOffset,
                        duration: 1.5,
                        delay: index * 0.15,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: triggerEl,
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        }
                    }
                );

                gsap.fromTo(counter, 
                    { val: 0 },
                    {
                        val: item.percentage,
                        duration: 1.5,
                        delay: index * 0.15,
                        ease: 'power2.out',
                        onUpdate: () => {
                            numSpan.textContent = Math.round(counter.val);
                        },
                        scrollTrigger: {
                            trigger: triggerEl,
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            } else {
                // Animação dinâmica via clique na aba (sem scrollTrigger)
                gsap.to(circle, {
                    strokeDashoffset: targetOffset,
                    duration: 1.2,
                    ease: 'power3.out'
                });

                gsap.to(counter, {
                    val: item.percentage,
                    duration: 1.2,
                    ease: 'power3.out',
                    onUpdate: () => {
                        numSpan.textContent = Math.round(counter.val);
                    }
                });
            }
        });
    };

    // Inicializa a aba Focus
    updateCardContent('focus');
    animateCards('focus', '#skills');

    // Eventos de clique nas Abas
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            if (tabName === currentTab) return;

            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            currentTab = tabName;

            // Linha de tempo de transição de texto com GSAP
            const tl = gsap.timeline();
            
            tl.to('.skill-card-widget .skill-label, .skill-card-widget .skill-detail', {
                opacity: 0,
                y: 5,
                duration: 0.15,
                stagger: 0.03,
                ease: 'power1.in',
                onComplete: () => {
                    updateCardContent(tabName);
                }
            });

            tl.to('.skill-card-widget .skill-label, .skill-card-widget .skill-detail', {
                opacity: 1,
                y: 0,
                duration: 0.35,
                stagger: 0.03,
                ease: 'power2.out'
            });

            animateCards(tabName);
        });
    });
};

// ===================================
// 13. Linha do Tempo Horizontal (GSAP ScrollTrigger + Pin)
// ===================================
const initHorizontalScroll = () => {
    const scrollWrap = document.querySelector('.horizontal-scroll-wrap');
    const introContent = document.querySelector('.intro-panel-content');
    if (!scrollWrap || !introContent) return;

    let mm = gsap.matchMedia();

    // DESKTOP: Ativa a rolagem horizontal travada (pin)
    mm.add("(min-width: 769px)", () => {
        const horizontalTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '#timeline',
                pin: true,
                scrub: 1,
                start: 'top top',
                end: () => `+=${scrollWrap.scrollWidth - window.innerWidth}`,
                invalidateOnRefresh: true
            }
        });

        // 1. Move o container horizontalmente para a esquerda
        horizontalTimeline.to(scrollWrap, {
            x: () => -(scrollWrap.scrollWidth - window.innerWidth),
            ease: 'none'
        });

        // 2. Faz o fade-out do bloco inicial durante a transição para a última tela
        horizontalTimeline.to(introContent, {
            opacity: 0,
            x: -50,
            ease: 'power1.out'
        }, '>-0.3');
        
        return () => {
            // Limpa as propriedades alteradas pelo GSAP ao redimensionar
            gsap.set(scrollWrap, { clearProps: "x,transform" });
            gsap.set(introContent, { clearProps: "opacity,x,transform" });
        };
    });

    // MOBILE: Rolagem vertical simples com efeitos de revelação sutil por card
    mm.add("(max-width: 768px)", () => {
        // Limpa propriedades caso tenha vindo do layout desktop
        gsap.set(scrollWrap, { clearProps: "x,transform" });
        gsap.set(introContent, { clearProps: "opacity,x,transform" });

        gsap.utils.toArray('.card-panel').forEach(panel => {
            const content = panel.querySelector('.panel-content');
            gsap.from(content, {
                scrollTrigger: {
                    trigger: panel,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out'
            });
        });
    });
};

// ===================================
// 14. Menu Hambúrguer Responsivo (Mobile Menu Overlay)
// ===================================
const initMobileMenu = () => {
    const hamburger = document.getElementById('hamburger-btn');
    const overlay = document.getElementById('mobile-menu-overlay');
    const links = document.querySelectorAll('.mobile-link, .mobile-nav-btn');
    if (!hamburger || !overlay) return;

    let isOpen = false;

    // Estado inicial com GSAP
    gsap.set(overlay, { xPercent: 100, display: 'none' });

    const openMenu = () => {
        isOpen = true;
        
        // Bloqueia a rolagem do Lenis para o fundo não mover
        if (typeof lenis !== 'undefined') lenis.stop();

        // Animação das linhas do hambúrguer (cruza as linhas 1 e 3, esconde a 2)
        gsap.to('.line-1', { y: 8, rotation: 45, duration: 0.3, ease: 'power2.out' });
        gsap.to('.line-2', { opacity: 0, scaleX: 0, duration: 0.2, ease: 'power2.in' });
        gsap.to('.line-3', { y: -9, rotation: -45, duration: 0.3, ease: 'power2.out' });

        // Abre o overlay e faz stagger nos links internos
        gsap.set(overlay, { display: 'flex' });
        gsap.to(overlay, { xPercent: 0, duration: 0.5, ease: 'power3.out' });

        gsap.fromTo(links, 
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, stagger: 0.06, duration: 0.4, delay: 0.2, ease: 'power2.out' }
        );
    };

    const closeMenu = () => {
        isOpen = false;
        
        // Libera a rolagem do Lenis
        if (typeof lenis !== 'undefined') lenis.start();

        // Hamburger voltando ao normal
        gsap.to('.line-1', { y: 0, rotation: 0, duration: 0.3, ease: 'power2.out' });
        gsap.to('.line-2', { opacity: 1, scaleX: 1, duration: 0.2, ease: 'power2.out' });
        gsap.to('.line-3', { y: 0, rotation: 0, duration: 0.3, ease: 'power2.out' });

        // Fecha o overlay
        gsap.to(overlay, { 
            xPercent: 100, 
            duration: 0.5, 
            ease: 'power3.inOut',
            onComplete: () => {
                gsap.set(overlay, { display: 'none' });
            }
        });
    };

    hamburger.addEventListener('click', () => {
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Fecha o menu ao clicar em qualquer link e faz smooth scroll
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            closeMenu();

            const targetAttr = link.getAttribute('href');
            if (targetAttr && targetAttr.startsWith('#')) {
                e.preventDefault();
                if (typeof lenis !== 'undefined') {
                    lenis.scrollTo(targetAttr, {
                        offset: 0,
                        duration: 1.2,
                        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
                    });
                }
            }
        });
    });
};

// Inicializa tudo ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
    initThreeJSBackground();
    initCardsTilt();
    initMagneticButtons();
    initTitleReveals();
    initSkillsSection();
    initHorizontalScroll();
    initMobileMenu();

    // Força o autoplay do vídeo de fundo (evita bloqueios do navegador)
    const video = document.getElementById('hero-video');
    if (video) {
        video.play().catch(() => {
            console.log("Autoplay bloqueado pelo navegador. Aguardando clique para reproduzir.");
            const playVideo = () => {
                video.play();
                document.removeEventListener('click', playVideo);
                document.removeEventListener('touchstart', playVideo);
            };
            document.addEventListener('click', playVideo);
            document.addEventListener('touchstart', playVideo);
        });
    }
});

console.log('✅ Todas as bibliotecas carregadas com sucesso!');
console.log('📦 GSAP:', typeof gsap !== 'undefined' ? 'OK' : 'ERRO');
console.log('📦 AOS:', typeof AOS !== 'undefined' ? 'OK' : 'ERRO');
console.log('📦 Typed.js:', typeof Typed !== 'undefined' ? 'OK' : 'ERRO');
console.log('📦 Three.js:', typeof THREE !== 'undefined' ? 'OK' : 'ERRO');
