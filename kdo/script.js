// Initialisation des animations 3D avec Three.js
document.addEventListener('DOMContentLoaded', function() {
    // Détection de l'appareil
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isTablet = /iPad|Android(?!.*Mobile)|Tablet/i.test(navigator.userAgent);
    
    // Configuration des fleurs 3D uniquement sur les appareils non mobiles
    if (!isMobile && typeof THREE !== 'undefined') {
        initFlowerScene();
    } else {
        // Sur mobile, on utilise les fleurs CSS
        const flowerCanvas = document.getElementById('flower-canvas');
        flowerCanvas.innerHTML = `
            <div class="mobile-flowers">
                <div class="mobile-flower"><i class="fas fa-spa"></i></div>
                <div class="mobile-flower"><i class="fas fa-leaf"></i></div>
                <div class="mobile-flower"><i class="fas fa-seedling"></i></div>
                <div class="mobile-flower"><i class="fas fa-feather-alt"></i></div>
            </div>
        `;
        
        // Ajuster la hauteur du conteneur sur mobile
        document.querySelector('.flowers-container').style.height = isTablet ? '400px' : '300px';
    }

    // CORRECTION ICI : Animation de la carte
    const card = document.querySelector('.new-year-card');
    if (card) {
        let isFlipped = false;
        
        // Fonction pour retourner la carte
        function flipCard() {
            isFlipped = !isFlipped;
            if (isFlipped) {
                card.style.transform = 'rotateY(180deg)';
            } else {
                card.style.transform = 'rotateY(0deg)';
            }
        }
        
        // Événements selon l'appareil
        if (isMobile) {
            // Sur mobile : clic simple
            card.addEventListener('click', flipCard);
            
            // Ajouter un feedback tactile
            card.addEventListener('touchstart', function() {
                this.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            });
        } else {
            // Sur desktop : survol
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'rotateY(180deg)';
                this.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'rotateY(0deg)';
                this.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            });
        }
    }

    // Contrôle de la musique
    const musicToggle = document.getElementById('music-toggle');
    const backgroundMusic = document.getElementById('background-music');
    
    // Variable pour suivre l'état de la musique
    let isPlaying = false;
    
    if (musicToggle && backgroundMusic) {
        // Optimiser pour mobile
        if (isMobile) {
            musicToggle.querySelector('.music-text').textContent = '';
        }
        
        // Fonction pour mettre à jour l'état du bouton
        function updateMusicButton() {
            if (isPlaying) {
                musicToggle.innerHTML = '<i class="fas fa-volume-up"></i><span class="music-text">Musique</span>';
                musicToggle.style.background = 'linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)';
            } else {
                musicToggle.innerHTML = '<i class="fas fa-music"></i><span class="music-text">Musique</span>';
                musicToggle.style.background = 'linear-gradient(135deg, #ff6b8b 0%, #ff9e80 100%)';
            }
        }
        
        // Gestionnaire de clic pour le bouton musique
        musicToggle.addEventListener('click', async function() {
            try {
                if (isPlaying) {
                    // Si la musique est en cours, la mettre en pause
                    backgroundMusic.pause();
                    isPlaying = false;
                } else {
                    // Si la musique est en pause, la jouer
                    await backgroundMusic.play();
                    isPlaying = true;
                }
                updateMusicButton();
            } catch (error) {
                console.error("Erreur avec la lecture audio:", error);
                // En cas d'erreur, changer l'icône pour indiquer un problème
                musicToggle.innerHTML = '<i class="fas fa-exclamation-triangle"></i><span class="music-text">Erreur</span>';
                musicToggle.style.background = 'linear-gradient(135deg, #ff0000 0%, #ff5555 100%)';
            }
        });
        
        // Gérer les événements de lecture/pause du lecteur audio
        backgroundMusic.addEventListener('play', function() {
            isPlaying = true;
            updateMusicButton();
        });
        
        backgroundMusic.addEventListener('pause', function() {
            isPlaying = false;
            updateMusicButton();
        });
        
        // Gérer les erreurs audio
        backgroundMusic.addEventListener('error', function(e) {
            console.error("Erreur audio:", e);
            musicToggle.innerHTML = '<i class="fas fa-exclamation-triangle"></i><span class="music-text">Erreur</span>';
            musicToggle.style.background = 'linear-gradient(135deg, #ff0000 0%, #ff5555 100%)';
        });
        
        // Initialiser l'état du bouton
        updateMusicButton();
    }

    // Création de confettis (moins sur mobile)
    createConfetti(isMobile ? 80 : 150);

    // Animation des éléments au défilement
    animateOnScroll();

    // Bouton retour en haut
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Indicateur de défilement
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            document.querySelector('.message-section').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // Optimisation pour les écrans tactiles
    if (isMobile) {
        // Augmenter la taille des zones cliquables
        document.querySelectorAll('button, .meaning, .wish-card, .new-year-card').forEach(element => {
            element.style.minHeight = '44px';
            element.style.minWidth = '44px';
        });
        
        // Feedback tactile pour la carte
        const cardElement = document.querySelector('.new-year-card');
        if (cardElement) {
            cardElement.style.cursor = 'pointer';
            
            // Feedback visuel au toucher
            cardElement.addEventListener('touchstart', function() {
                this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.25)';
            });
            
            cardElement.addEventListener('touchend', function() {
                this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            });
        }
    }

    // Message de bienvenue dans la console
    console.log("%c🌸 Bonne Année Sylviane & Moussa! 🌸", "color: #d32f75; font-size: 18px; font-weight: bold;");
    console.log(`%cOptimisé pour ${isMobile ? 'mobile' : 'desktop'}`, "color: #5a189a; font-size: 14px;");
});

// Fonction pour initialiser la scène 3D avec Three.js
function initFlowerScene() {
    const container = document.getElementById('flower-canvas');
    if (!container) return;
    
    // Vérifier la performance
    const isLowPerformance = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) &&
                             navigator.userAgent.match(/Android.*AppleWebKit\/(\d+)/)?.[1] < 537;
    
    // Dimensions
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    // Créer la scène
    const scene = new THREE.Scene();
    
    // Créer la caméra
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 5;
    
    // Créer le rendu avec optimisation
    const renderer = new THREE.WebGLRenderer({ 
        antialias: !isLowPerformance,
        alpha: true,
        powerPreference: isLowPerformance ? "low-power" : "high-performance"
    });
    
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Limiter le pixel ratio pour la performance
    container.appendChild(renderer.domElement);
    
    // Ajouter des lumières
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);
    
    // Créer des fleurs (moins sur mobile)
    const flowerCount = isLowPerformance ? 3 : 7;
    const flowers = [];
    
    // Matériaux pour les pétales
    const petalMaterials = [
        new THREE.MeshLambertMaterial({ color: 0xff6b8b }),
        new THREE.MeshLambertMaterial({ color: 0xff9e80 }),
        new THREE.MeshLambertMaterial({ color: 0xd32f75 }),
        new THREE.MeshLambertMaterial({ color: 0xffd166 }),
        new THREE.MeshLambertMaterial({ color: 0xef476f })
    ];
    
    // Matériaux pour les tiges et feuilles
    const stemMaterial = new THREE.MeshLambertMaterial({ color: 0x4caf50 });
    
    for (let i = 0; i < flowerCount; i++) {
        const flower = new THREE.Group();
        
        // Tige (géométrie simplifiée sur mobile)
        const stemGeometry = new THREE.CylinderGeometry(0.05, 0.05, 2, isLowPerformance ? 6 : 8);
        const stem = new THREE.Mesh(stemGeometry, stemMaterial);
        stem.position.y = -1;
        flower.add(stem);
        
        // Feuilles
        const leafGeometry = new THREE.ConeGeometry(0.3, 0.8, isLowPerformance ? 3 : 4);
        const leaf = new THREE.Mesh(leafGeometry, stemMaterial);
        leaf.rotation.z = Math.PI / 4;
        leaf.position.set(0.3, -0.5, 0);
        flower.add(leaf);
        
        // Fleur (pétales)
        const petalCount = isLowPerformance ? 6 : 8;
        const petalGroup = new THREE.Group();
        
        for (let j = 0; j < petalCount; j++) {
            const petalGeometry = new THREE.ConeGeometry(0.4, 0.8, isLowPerformance ? 3 : 4);
            const petalMaterial = petalMaterials[Math.floor(Math.random() * petalMaterials.length)];
            const petal = new THREE.Mesh(petalGeometry, petalMaterial);
            
            // Positionner les pétales en cercle
            const angle = (j / petalCount) * Math.PI * 2;
            petal.position.x = Math.cos(angle) * 0.5;
            petal.position.z = Math.sin(angle) * 0.5;
            petal.rotation.y = angle;
            petal.rotation.x = Math.PI / 2;
            
            petalGroup.add(petal);
        }
        
        // Centre de la fleur
        const centerGeometry = new THREE.SphereGeometry(0.3, isLowPerformance ? 8 : 16, isLowPerformance ? 6 : 16);
        const centerMaterial = new THREE.MeshLambertMaterial({ color: 0xffd166 });
        const center = new THREE.Mesh(centerGeometry, centerMaterial);
        petalGroup.add(center);
        
        petalGroup.position.y = 0.5;
        flower.add(petalGroup);
        
        // Positionner la fleur aléatoirement
        flower.position.x = (Math.random() - 0.5) * 8;
        flower.position.y = (Math.random() - 0.5) * 3;
        flower.position.z = (Math.random() - 0.5) * 5;
        
        // Rotation aléatoire
        flower.rotation.x = Math.random() * Math.PI;
        flower.rotation.y = Math.random() * Math.PI;
        
        // Ajouter la fleur à la scène
        scene.add(flower);
        flowers.push(flower);
    }
    
    // Variables pour l'animation
    let frameId = null;
    let lastTime = 0;
    const fpsLimit = 30; // Limiter les FPS pour économiser la batterie
    
    // Animation optimisée
    function animate(time) {
        frameId = requestAnimationFrame(animate);
        
        // Limiter les FPS
        if (time - lastTime < 1000 / fpsLimit) return;
        lastTime = time;
        
        // Faire tourner les fleurs
        flowers.forEach((flower, index) => {
            flower.rotation.y += 0.01;
            flower.rotation.x += 0.005;
            
            // Mouvement de flottement léger
            flower.position.y += Math.sin(time * 0.001 + index) * 0.002;
        });
        
        // Faire tourner la caméra lentement
        camera.position.x = Math.sin(time * 0.0005) * 3;
        camera.position.z = Math.cos(time * 0.0005) * 3 + 5;
        camera.lookAt(0, 0, 0);
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Redimensionnement optimisé
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            const newWidth = container.clientWidth;
            const newHeight = container.clientHeight;
            
            camera.aspect = newWidth / newHeight;
            camera.updateProjectionMatrix();
            
            renderer.setSize(newWidth, newHeight);
        }, 250);
    });
    
    // Nettoyer Three.js lorsque la page est cachée
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            if (frameId) {
                cancelAnimationFrame(frameId);
                frameId = null;
            }
        } else {
            if (!frameId) {
                lastTime = performance.now();
                animate(lastTime);
            }
        }
    });
}

// Fonction pour créer des confettis
function createConfetti(count = 150) {
    const confettiContainer = document.getElementById('confetti-container');
    if (!confettiContainer) return;
    
    const colors = ['#ff6b8b', '#ff9e80', '#4caf50', '#5a189a', '#ffd166', '#ef476f'];
    
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Style aléatoire
        const size = Math.random() * 10 + 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.backgroundColor = color;
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.position = 'absolute';
        confetti.style.top = `${Math.random() * 100}vh`;
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.opacity = Math.random() * 0.5 + 0.3;
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        confetti.style.willChange = 'transform, opacity';
        
        // Animation
        const animationDuration = Math.random() * 10 + 10;
        const animationDelay = Math.random() * 5;
        
        confetti.style.animation = `confettiFall ${animationDuration}s linear ${animationDelay}s infinite`;
        
        confettiContainer.appendChild(confetti);
    }
    
    // Ajouter l'animation CSS pour les confettis
    if (!document.querySelector('#confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
            @keyframes confettiFall {
                0% {
                    transform: translateY(-100px) rotate(0deg);
                    opacity: 0.5;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 0.8;
                }
                100% {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
            
            @media (prefers-reduced-motion: reduce) {
                .confetti {
                    display: none !important;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Animation au défilement optimisée
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const elementsToAnimate = document.querySelectorAll('.meaning, .wish-card, .message-container');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
}

// Optimisation du chargement des polices
if ('fonts' in document) {
    document.fonts.load('1rem "Dancing Script"').then(() => {
        document.body.style.opacity = 1;
    });
}