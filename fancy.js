const canvas = document.getElementById("netCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const numPoints = 10;
const points = [];
const mouse = { x: canvas.width / 2, y: canvas.height / 2 };
let gridSize = 0;

class Point {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.originX = x;
        this.originY = y;
        this.size = 3;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();
    }

    update() {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const force = Math.min(200 / dist, 8);
        const angle = Math.atan2(dy, dx);

        // use -= instead of += to make points flee the mouse
        this.x += Math.cos(angle) * force;
        this.y += Math.sin(angle) * force;

        // spring back toward home position
        this.x += (this.originX - this.x) * 0.05;
        this.y += (this.originY - this.y) * 0.05;

        this.draw();
    }
}

function createPoints() {
    gridSize = Math.min(canvas.width, canvas.height) / 10;
    for (let i = 0; i < numPoints; i++) {
        for (let j = 0; j < numPoints; j++) {
            const x = i * gridSize + canvas.width / 6;
            const y = j * gridSize + canvas.height / 6;
            points.push(new Point(x, y));
        }
    }
}

function connectPoints() {
    ctx.strokeStyle = "rgba(255,255,255,0.6)";
    ctx.lineWidth = 1;
    const maxDist = gridSize * 1.5;
    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const dx = points[i].x - points[j].x;
            const dy = points[i].y - points[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < maxDist) {
                ctx.beginPath();
                ctx.moveTo(points[i].x, points[i].y);
                ctx.lineTo(points[j].x, points[j].y);
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    points.forEach((point) => point.update());
    connectPoints();
    requestAnimationFrame(animate);
}

canvas.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

canvas.addEventListener("click", () => {
    points.forEach((point) => {
        point.x += Math.random() * 50 - 25;
        point.y += Math.random() * 50 - 25;
    });
});

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    points.length = 0;
    createPoints();
});

createPoints();
animate();