let scene, camera, renderer, player, clock;
let obstacles = [];
let coins = [];
let lanes = [-2, 0, 2]; 
let currentLane = 1; 
let score = 0;
let gameActive = true;
let speed = 0.2;

init();
animate();

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87CEEB);

    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 5, 10);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(0, 10, 5);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0x404040));

    const groundGeo = new THREE.PlaneGeometry(7, 1000);
    const groundMat = new THREE.MeshPhongMaterial({ color: 0x333333 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    for(let i = 0; i < 2; i++) {
        const lineGeo = new THREE.PlaneGeometry(0.1, 1000);
        const lineMat = new THREE.MeshBasicMaterial({color: 0xffffff});
        const line = new THREE.Mesh(lineGeo, lineMat);
        line.rotation.x = -Math.PI / 2;
        line.position.set(i === 0 ? -1 : 1, 0.01, 0);
        scene.add(line);
    }

    const playerGeo = new THREE.BoxGeometry(1, 1.5, 1);
    const playerMat = new THREE.MeshPhongMaterial({ color: 0x00ff00 });
    player = new THREE.Mesh(playerGeo, playerMat);
    player.position.y = 0.75;
    scene.add(player);

    clock = new THREE.Clock();

    window.addEventListener('keydown', (e) => {
        if (!gameActive) return;
        if (e.key === "ArrowLeft" && currentLane > 0) currentLane--;
        if (e.key === "ArrowRight" && currentLane < 2) currentLane++;
    });

    spawnObstacles();
}

function spawnObstacles() {
    setInterval(() => {
        if (!gameActive) return;
        const obsGeo = new THREE.ConeGeometry(0.7, 1.5, 4);
        const obsMat = new THREE.MeshPhongMaterial({ color: 0xff0000 });
        const obs = new THREE.Mesh(obsGeo, obsMat);
        obs.position.set(lanes[Math.floor(Math.random() * 3)], 0.75, -50);
        scene.add(obs);
        obstacles.push(obs);
    }, 1000);
}

function animate() {
    if (gameActive) {
        requestAnimationFrame(animate);
        player.position.x = THREE.MathUtils.lerp(player.position.x, lanes[currentLane], 0.1);
        speed += 0.00005;

        obstacles.forEach((obj, index) => {
            obj.position.z += speed * 60;
            if (obj.position.z > -0.5 && obj.position.z < 0.5 && 
                Math.abs(obj.position.x - player.position.x) < 0.8) {
                gameOver();
            }
            if (obj.position.z > 10) {
                scene.remove(obj);
                obstacles.splice(index, 1);
            }
        });
    }
    renderer.render(scene, camera);
}

function gameOver() {
    gameActive = false;
    document.getElementById('restart-menu').style.display = 'block';
}

window.resetGame = function() {
    location.reload(); 
}