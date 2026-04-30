// --- FONDO ANIMADO: PLASMA FUTURISTA (con tsParticles) ---
tsParticles.load("fondo-animado", {
    fpsLimit: 60,
    particles: {
        number: {
            value: 80, // Cantidad de partículas
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: ["#a020f0", "#ffffff", "#5a189a"] // Paleta violeta, blanco, violeta oscuro
        },
        shape: {
            type: "circle" // Forma básica
        },
        opacity: {
            value: 0.5,
            random: true,
            anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.1,
                sync: false
            }
        },
        size: {
            value: 8,
            random: true,
            anim: {
                enable: true,
                speed: 3,
                size_min: 0.3,
                sync: false
            }
        },
        move: {
            enable: true,
            speed: 1.5,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false,
            attract: {
                enable: true,
                rotateX: 600,
                rotateY: 1200
            }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#a020f0", // Conexiones violetas
            opacity: 0.3,
            width: 1
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: {
                enable: true,
                mode: "grab" // Las partículas se conectan al mouse
            },
            onclick: {
                enable: true,
                mode: "push"
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 140,
                line_linked: {
                    opacity: 1
                }
            },
            bubble: {
                distance: 400,
                size: 40,
                duration: 2,
                opacity: 8,
                speed: 3
            },
            repulse: {
                distance: 200,
                duration: 0.4
            },
            push: {
                particles_nb: 4
            },
            remove: {
                particles_nb: 2
            }
        }
    },
    retina_detect: true,
    background: {
        color: "#000000",
        image: "",
        position: "50% 50%",
        repeat: "no-repeat",
        size: "cover"
    }
});


// --- INTERACTIVIDAD CON EL MOUSE (Aura y Movimiento PNG) ---

const hero = document.getElementById('inicio');
const imageContainer = document.querySelector('.imagen-hero-container');
const image = document.querySelector('.png-movimiento');
const aura = document.querySelector('.aura-futurista');

hero.addEventListener('mousemove', (e) => {
    // Calculamos la posición del mouse relativa al centro del hero
    const rect = hero.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const offsetX = (mouseX - centerX) / centerX; // Valor entre -1 y 1
    const offsetY = (mouseY - centerY) / centerY; // Valor entre -1 y 1

    // 1. MOVIMIENTO DE LA IMAGEN PNG (Parallax sutil)
    // Movimiento en X e Y sutil, y una pequeña rotación 3D
    const moveFactorImage = 15; // Ajusta la intensidad del movimiento
    const rotateFactor = 5; // Ajusta la intensidad de la rotación

    const moveX = offsetX * moveFactorImage;
    const moveY = offsetY * moveFactorImage;
    const rotateY = offsetX * rotateFactor;
    const rotateX = -offsetY * rotateFactor; // Invertimos para efecto intuitivo

    image.style.transform = `translate(${moveX}px, ${moveY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;


    // 2. MOVIMIENTO DE L'AURA (Movimiento más pronunciado)
    const moveFactorAura = 30; // Mayor movimiento que la imagen
    const auraX = offsetX * moveFactorAura;
    const auraY = offsetY * moveFactorAura;

    aura.style.transform = `translate(${auraX}px, ${auraY}px) scale(1.1)`;
    aura.style.opacity = '0.9'; // Aumenta la intensidad al mover el mouse
});

// Restaurar la posición original cuando el mouse sale
hero.addEventListener('mouseleave', () => {
    image.style.transform = 'translate(0px, 0px) rotateX(0deg) rotateY(0deg)';
    aura.style.transform = 'translate(0px, 0px) scale(1)';
    aura.style.opacity = '0.7';
});