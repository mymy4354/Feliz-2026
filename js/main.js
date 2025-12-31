

// === CONFIGURAÇÃO (Edite suas memórias aqui) ===
// DICA: Como a galáxia agora é maior, use números maiores para as posições (ex: entre -30 e 30)
const mensagemCentral = {
    titulo: "Feliz 2026 meu amigo ✨", 
    texto: "Parei o universo um instante só pra te dizer o que guardei em silêncio durante todo o seu 2025. Eu te observei de longe, vi o quanto você se esforçou, vi suas guerras silenciosas e como você se manteve de pé mesmo quando tudo parecia pesado um caus. E, daqui do meu canto, eu torci por cada vitória sua com um orgulho que nem cabe no peito.\n\nConfesso que tenho medo de falar sobre 'nós'. Tenho aquele trauma antigo de achar que, quando a gente se entrega, as pessoas partem. Às vezes sinto que me falta um manual de como te amar sem estragar as coisas, porque a ideia de te perder me assusta mais do que qualquer coisa. O mundo lá fora é frio, meio Alasca, e você se tornou o único lugar quente onde eu quero ficar.\n\nMas por você, o risco vale a pena. Eu viajaria o mundo inteiro ou criaria essa galáxia inteira só pra te ver sorrindo. Você se tornou minha música favorita num dia de chuva e eu não quero que a gente seja só uma fase passageira.\n\nEu quero que 2026 seja o nosso ano e que, quando 2027 chegar, a gente ainda esteja aqui, segurando a mão um do outro. Porque você trouxe cor pro meu mundo cinza e, sendo bem sincera... ❤️", 
    img: ""
};
const memorias = [
    { titulo: "💕 Órbitas", texto: "Há coisas que a gravidade não explica. Como dois corpos celestes que se encontram no vasto vazio e decidem girar juntos, contra todas as probabilidades do universo.", img: "", pos: {x: 20, y: 8, z: 15}, color: 0xff6b9d },
    { titulo: "✨ Constelações", texto: "Entre bilhões de estrelas, algumas se alinham e criam sentido. Somos assim: dois pontos distantes que o acaso aproximou, formando algo maior que nós mesmos.", img: "", pos: {x: -18, y: -10, z: -20}, color: 0x6b9dff }
];

// === SETUP THREE.JS ===
const scene = new THREE.Scene();
// Fundo preto sólido para destacar as estrelas brancas
scene.background = new THREE.Color(0x000000); 

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
// Posição inicial da câmera (longe e no alto para ver a explosão)
camera.position.set(0, 100, 0); 

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// --- CONTROLES DE NAVEGAÇÃO (ORBITCONTROLS) ---
// Isso resolve o problema da navegação ruim. É o padrão ouro.
controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // Movimento suave (inércia)
controls.dampingFactor = 0.05;
controls.enablePan = false; // Impede arrastar o centro para fora da tela
controls.minDistance = 5;   // Zoom máximo
controls.maxDistance = 200; // Zoom mínimo
controls.autoRotate = false; // Começa parado
controls.enabled = false; // Desabilitado até a explosão acabar

// --- CRIANDO A GALÁXIA BRANCA E ESPAÇADA ---
const geometry = new THREE.BufferGeometry();
const count = 20000; // 20 mil estrelas
const positions = new Float32Array(count * 3);
const finalPositions = new Float32Array(count * 3);
const sizes = new Float32Array(count);

for(let i = 0; i < count; i++) {
    const i3 = i * 3;
    // AUMENTADO O RAIO: Multipliquei por 40 para ficarem bem espaçadas
    const radius = Math.random() * 40 + 2; 
    const spinAngle = radius * 2;
    const branchAngle = (i % 3) * ((Math.PI * 2) / 3);

    const randomX = (Math.random() - 0.5) * 5;
    const randomY = (Math.random() - 0.5) * 5;
    const randomZ = (Math.random() - 0.5) * 5;

    // Posição FINAL
    finalPositions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
    // Aumentei o espalhamento vertical também
    finalPositions[i3+1] = (Math.random() - 0.5) * (radius * 0.4) + randomY; 
    finalPositions[i3+2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

    // Posição INICIAL (Centro)
    positions[i3] = 0; positions[i3+1] = 0; positions[i3+2] = 0;

    // Tamanhos variados
    sizes[i] = Math.random() * 0.4 + 0.1;
}

geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

// Textura de ponto de luz suave
function getStarTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 64; canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32,32,0,32,32,32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.3, 'rgba(255,255,255,0.8)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,64,64);
    return new THREE.CanvasTexture(canvas);
}

const material = new THREE.PointsMaterial({
    size: 0.5,
    sizeAttenuation: true,
    color: 0xffffff, // COR BRANCA PURA
    map: getStarTexture(),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const galaxy = new THREE.Points(geometry, material);
scene.add(galaxy);

// --- OBJETOS INTERATIVOS ---
const interactiveObjects = [];
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

// Sol Central (Dourado)
const sun = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), new THREE.MeshBasicMaterial({ color: 0xffdd00 }));
sun.add(new THREE.Mesh(new THREE.SphereGeometry(2, 32, 32), new THREE.MeshBasicMaterial({ color: 0xffaa00, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending })));
sun.userData = { data: mensagemCentral, type: 'center' };
scene.add(sun);
interactiveObjects.push(sun);

// Planetas Coloridos e Realistas
memorias.forEach(mem => {
    // Planeta principal com cor específica
    const planetGeometry = new THREE.SphereGeometry(1.5, 32, 32);
    const planetMaterial = new THREE.MeshBasicMaterial({ color: mem.color });
    const planet = new THREE.Mesh(planetGeometry, planetMaterial);
    
    // Atmosfera brilhante ao redor
    const glowGeometry = new THREE.SphereGeometry(2.2, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({ 
        color: mem.color, 
        transparent: true, 
        opacity: 0.3,
        blending: THREE.AdditiveBlending 
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    planet.add(glow);
    
    planet.position.set(mem.pos.x, mem.pos.y, mem.pos.z);
    planet.userData = { data: mem, type: 'memory' };
    scene.add(planet);
    interactiveObjects.push(planet);
});

// === COMETAS REALISTAS ===
const comets = [];
class Comet {
    constructor() {
        // Núcleo branco brilhante do cometa
        const coreGeometry = new THREE.SphereGeometry(0.3, 16, 16);
        const coreMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
        this.core = new THREE.Mesh(coreGeometry, coreMaterial);
        
        // Cauda branca longa e realista
        const tailGeometry = new THREE.ConeGeometry(0.15, 8, 16);
        const tailMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xffffff, 
            transparent: true, 
            opacity: 0.4 
        });
        this.tail = new THREE.Mesh(tailGeometry, tailMaterial);
        this.tail.rotation.x = Math.PI / 2;
        this.tail.position.z = -4;
        
        // Brilho ao redor do núcleo
        const glowGeometry = new THREE.SphereGeometry(0.6, 16, 16);
        const glowMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xffffff, 
            transparent: true, 
            opacity: 0.3,
            blending: THREE.AdditiveBlending
        });
        this.glow = new THREE.Mesh(glowGeometry, glowMaterial);
        
        this.group = new THREE.Group();
        this.group.add(this.core);
        this.group.add(this.tail);
        this.group.add(this.glow);
        
        // Posição inicial nas bordas da galáxia
        const angle = Math.random() * Math.PI * 2;
        const radius = 70;
        this.group.position.set(
            Math.cos(angle) * radius,
            (Math.random() - 0.5) * 40,
            Math.sin(angle) * radius
        );
        
        // Velocidade mais lenta e suave
        const targetAngle = angle + Math.PI + (Math.random() - 0.5) * 0.3;
        this.velocity = {
            x: Math.cos(targetAngle) * 0.2,
            y: (Math.random() - 0.5) * 0.05,
            z: Math.sin(targetAngle) * 0.2
        };
        
        scene.add(this.group);
    }
    
    update() {
        // Move o cometa suavemente
        this.group.position.x += this.velocity.x;
        this.group.position.y += this.velocity.y;
        this.group.position.z += this.velocity.z;
        
        // Orienta na direção do movimento
        const direction = new THREE.Vector3(
            this.velocity.x,
            this.velocity.y,
            this.velocity.z
        ).normalize();
        this.group.lookAt(
            this.group.position.x + direction.x,
            this.group.position.y + direction.y,
            this.group.position.z + direction.z
        );
        
        // Remove quando sair da galáxia
        const distance = this.group.position.length();
        if(distance > 90 || distance < 5) {
            scene.remove(this.group);
            return false;
        }
        return true;
    }
}

// Criar cometas raramente
let cometInterval;
function startComets() {
    // Apenas 1 cometa inicial
    comets.push(new Comet());
    
    // Novo cometa a cada 8 segundos (menos frequente)
    cometInterval = setInterval(() => {
        comets.push(new Comet());
    }, 8000);
}

// === FOTOS QUADRADAS FIXAS CLICÁVEIS ===
const photoFrames = [];
const photoData = [
    { pos: {x: -12, y: 8, z: -10}, img: 'img/foto1.jpg', titulo: '📸 2024 - Uma foto importante', texto: 'Essa foto é de 2024, mas é muito especial pra mim! kks 💕' },
    { pos: {x: 15, y: -6, z: 12}, img: 'img/foto2.jpg', titulo: '📸 Foi uma pena...', texto: 'Não conseguimos continuar jogando nesse mundo, mas a memória ficou! 🎮💔' },
    { pos: {x: -8, y: 12, z: 15}, img: 'img/foto3.jpg', titulo: '📸 Lembranças importantes', texto: 'Uma das minhas lembranças mais importantes... Tenho tanta saudade de sair assim com você! 💖✨' }
];

photoData.forEach((data, index) => {
    // Carregar a imagem real
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load(data.img);
    
    // Criar plano com a foto
    const geometry = new THREE.PlaneGeometry(6, 6);
    const material = new THREE.MeshBasicMaterial({ 
        map: texture, 
        side: THREE.DoubleSide
    });
    
    const photo = new THREE.Mesh(geometry, material);
    photo.position.set(data.pos.x, data.pos.y, data.pos.z);
    
    // Adicionar brilho branco ao redor para destacar
    const glowGeometry = new THREE.PlaneGeometry(6.5, 6.5);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.4,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    glow.position.z = -0.1;
    photo.add(glow);
    
    // Rotação fixa para ficar voltada para o centro
    photo.lookAt(0, 0, 0);
    
    // Dados para clique
    photo.userData = { 
        data: { 
            titulo: data.titulo, 
            texto: data.texto, 
            img: data.img 
        }, 
        type: 'photo',
        originalScale: 1
    };
    
    scene.add(photo);
    photoFrames.push(photo);
    interactiveObjects.push(photo);
});

// === ANIMAÇÃO E EVENTOS ===
let isExploded = false;

document.getElementById('start-btn').addEventListener('click', () => {
    document.getElementById('start-screen').style.opacity = 0;
    setTimeout(() => document.getElementById('start-screen').remove(), 1000);
    document.getElementById('musica').play().catch(()=>{});

    // Inicia apenas cometas
    startComets();

    // Explosão das estrelas
    const anim = { value: 0 };
    gsap.to(anim, {
        value: 1, duration: 3.5, ease: "power3.out",
        onUpdate: () => {
            const currentPos = geometry.attributes.position.array;
            for(let i=0; i<count; i++) {
                const i3 = i*3;
                currentPos[i3] = finalPositions[i3] * anim.value;
                currentPos[i3+1] = finalPositions[i3+1] * anim.value;
                currentPos[i3+2] = finalPositions[i3+2] * anim.value;
            }
            geometry.attributes.position.needsUpdate = true;
        },
        onComplete: () => { 
            isExploded = true; 
            // Habilita os controles e a rotação automática APÓS a explosão
            controls.enabled = true;
            controls.autoRotate = true;
            controls.autoRotateSpeed = 0.5;
        }
    });

    // Move a Câmera para uma posição angular bonita
    gsap.to(camera.position, { duration: 4, x: 40, y: 20, z: 50, ease: "power2.inOut" });
});

// Variáveis para detectar toque vs arrasto
let touchStartX = 0;
let touchStartY = 0;
let touchMoved = false;

// Função para lidar com cliques/toques
function handleInteraction(clientX, clientY) {
    if(!isExploded) return;
    mouse.x = (clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    
    // Aumenta a tolerância do raycaster para mobile
    raycaster.params.Points.threshold = 0.5;
    
    const intersects = raycaster.intersectObjects(interactiveObjects, true);
    if(intersects.length > 0) {
        let targetObject = intersects[0].object;
        
        // Se clicou no glow (filho), pega o parent
        if(!targetObject.userData.data && targetObject.parent) {
            targetObject = targetObject.parent;
        }
        
        // Verifica se tem userData válido
        if(targetObject.userData && targetObject.userData.data) {
            abrirModal(targetObject.userData);
        }
    }
}

// Clique para PC
renderer.domElement.addEventListener('click', event => {
    handleInteraction(event.clientX, event.clientY);
});

// Touch para celular - detecta início do toque
renderer.domElement.addEventListener('touchstart', event => {
    if(event.touches.length > 0) {
        const touch = event.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        touchMoved = false;
    }
}, { passive: false });

// Detecta se o usuário está arrastando
renderer.domElement.addEventListener('touchmove', event => {
    if(event.touches.length > 0) {
        const touch = event.touches[0];
        const deltaX = Math.abs(touch.clientX - touchStartX);
        const deltaY = Math.abs(touch.clientY - touchStartY);
        // Se moveu mais de 10px, considera como arrasto
        if(deltaX > 10 || deltaY > 10) {
            touchMoved = true;
        }
    }
}, { passive: false });

// Touch para celular - só ativa se não foi arrasto
renderer.domElement.addEventListener('touchend', event => {
    if(event.changedTouches.length > 0 && !touchMoved) {
        const touch = event.changedTouches[0];
        event.preventDefault(); // Previne comportamento padrão
        handleInteraction(touch.clientX, touch.clientY);
    }
}, { passive: false });

// Loop Principal
const clock = new THREE.Clock();
function animate() {
    const time = clock.getElapsedTime();
    
    // ATUALIZA OS CONTROLES (Essencial para a navegação suave)
    controls.update(); 

    // Pulsação dos objetos
    sun.scale.setScalar(1 + Math.sin(time * 2) * 0.05);
    interactiveObjects.forEach(obj => {
        if(obj.userData.type === 'memory') {
            // Pulsação suave da atmosfera do planeta
            obj.children[0].scale.setScalar(1 + Math.sin(time * 2 + obj.position.x) * 0.15);
        }
    });

    // Atualiza apenas os cometas
    for(let i = comets.length - 1; i >= 0; i--) {
        if(!comets[i].update()) {
            comets.splice(i, 1);
        }
    }

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();

// === MODAL ===
const modal = document.getElementById('modal');
const mCard = document.getElementById('modal-card');
const mImg = document.getElementById('m-img');

// Variável para rastrear foto em zoom
let photoInZoom = null;

function abrirModal(data) {
    // Se for uma foto, dá zoom nela antes de abrir o modal
    if(data.type === 'photo') {
        // Encontra a foto clicada
        const clickedPhoto = interactiveObjects.find(obj => obj.userData === data);
        if(clickedPhoto) {
            photoInZoom = clickedPhoto;
            // Anima zoom na foto
            gsap.to(clickedPhoto.scale, { 
                duration: 0.5, 
                x: 2, 
                y: 2, 
                z: 2,
                ease: "back.out(1.7)"
            });
            // Pequeno delay antes de abrir o modal para ver o zoom
            setTimeout(() => {
                showModal(data);
            }, 300);
            return;
        }
    }
    showModal(data);
}

function showModal(data) {
    document.getElementById('m-titulo').innerText = data.data.titulo;
    document.getElementById('m-texto').innerText = data.data.texto;
    if(data.data.img) { mImg.src = data.data.img; mImg.style.display = 'block'; } 
    else { mImg.style.display = 'none'; }
    if(data.type === 'center') mCard.classList.add('center-style');
    else mCard.classList.remove('center-style');
    modal.classList.add('active');
    controls.autoRotate = false; // Para de girar ao ler
}

function fecharModal() {
    // Se havia uma foto em zoom, volta ao tamanho normal
    if(photoInZoom) {
        gsap.to(photoInZoom.scale, { 
            duration: 0.4, 
            x: 1, 
            y: 1, 
            z: 1,
            ease: "power2.out"
        });
        photoInZoom = null;
    }
    modal.classList.remove('active');
    controls.autoRotate = true; // Volta a girar
}
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
