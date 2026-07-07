// Initialize scene, camera, and renderer
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0d0d0d);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
const canvas = document.getElementById("visualization");
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Add lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 10, 7.5);
directionalLight.castShadow = true;
scene.add(directionalLight);

// Add a simple spinning torus as a placeholder for dynamic visualization
class TorusKnot {
    constructor() {
        this.geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
        this.material = new THREE.MeshStandardMaterial({
            color: 0xd4af37, // Champagne gold
            metalness: 0.9,
            roughness: 0.2
        });
        this.mesh = new THREE.Mesh(this.geometry, this.material);
        this.mesh.castShadow = true;
        this.mesh.receiveShadow = true;
    }

    addToScene(scene) {
        scene.add(this.mesh);
    }

    rotate(x = 0.01, y = 0.01) {
        this.mesh.rotation.x += x;
        this.mesh.rotation.y += y;
    }
}

const torusKnot = new TorusKnot();
torusKnot.addToScene(scene);

// State management for zoom and pan
const state = {
    zoom: 5,
    panX: 0,
    panY: 0,
};

function updateCamera() {
    camera.position.set(state.panX, state.panY, state.zoom);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
}

// Ensure initial render
updateCamera();

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Rotate the torus for dynamic effect
    torusKnot.rotate();

    // Continuously render the scene
    renderer.render(scene, camera);
}

// Start animation loop after DOM is fully loaded
window.addEventListener('load', () => {
    animate();
});

// Event listeners for controls
const ZOOM_INCREMENT = 0.5;
const ZOOM_LIMIT_MIN = 1;
const ZOOM_LIMIT_MAX = 20;
const PAN_INCREMENT = 0.5;

function zoomIn() {
    state.zoom = Math.max(state.zoom - ZOOM_INCREMENT, ZOOM_LIMIT_MIN);
    updateCamera();
}

function zoomOut() {
    state.zoom = Math.min(state.zoom + ZOOM_INCREMENT, ZOOM_LIMIT_MAX);
    updateCamera();
}

function panLeft() {
    state.panX -= PAN_INCREMENT;
    updateCamera();
}

function panRight() {
    state.panX += PAN_INCREMENT;
    updateCamera();
}

document.getElementById('zoom-in').addEventListener('click', zoomIn);
document.getElementById('zoom-out').addEventListener('click', zoomOut);
document.getElementById('pan-left').addEventListener('click', panLeft);
document.getElementById('pan-right').addEventListener('click', panRight);

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp' || event.key === 'w') {
        zoomOut();
    } else if (event.key === 'ArrowDown' || event.key === 's') {
        zoomIn();
    } else if (event.key === 'ArrowLeft' || event.key === 'a') {
        panLeft();
    } else if (event.key === 'ArrowRight' || event.key === 'd') {
        panRight();
    }
});

// Handle resizing of the window
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    updateCamera(); // Ensure to update camera for new aspect ratio
});