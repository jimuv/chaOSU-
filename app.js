const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = 800;
canvas.height = 600;

ctx.fillStyle = 'white';


const cursorImg = new Image();
cursorImg.src = 'assets/cursor.png';
const cursorImg1 = new Image();
cursorImg1.src = 'assets/cursor.png';
const cursorImg2 = new Image();
cursorImg2.src = 'assets/Gcursor.png';
const cursorImg3 = new Image();
cursorImg3.src = 'assets/Bcursor.png';
const cursorImg4 = new Image();
cursorImg4.src = 'assets/Ycursor.png';

const cursorSize = 48;
let cursor1 = 1;
let cursor2 = 1;
let cursor3 = 1;
let cursor4 = 1;

let cursor1x = 0;
let cursor1y = 0;
let cursor2x = 0;
let cursor2y = 0;
let cursor3x = 0;
let cursor3y = 0;
let cursor4x = 0;
let cursor4y = 0;

let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;
let justClicked = false;
let gameScreen = 'menu';
let score = 0;
let urTicks = [];
let start = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    width: 50,
    height: 50,
    text: 'Start'
};

let hitSound = new Audio('assets/hit.mp3');
let missSound = new Audio('assets/miss.mp3');
canvas.style.cursor = 'none';
canvas.addEventListener('mousemove', (event) => {
    // const rect = canvas.getBoundingClientRect();
    // mouseX = (event.clientX - rect.left) * (canvas.width / rect.width);
    // mouseY = (event.clientY - rect.top) * (canvas.height / rect.height);
    if (document.pointerLockElement === canvas) {
        mouseX += event.movementX;
        mouseY += event.movementY;
        mouseX = Math.max(0, Math.min(canvas.width, mouseX));
        mouseY = Math.max(0, Math.min(canvas.height, mouseY));
    } else {
        const rect = canvas.getBoundingClientRect();
        mouseX = (event.clientX - rect.left) * (canvas.width / rect.width);
        mouseY = (event.clientY - rect.top) * (canvas.height / rect.height);
    }
});

canvas.addEventListener('mousedown', () => {
    justClicked = true;
});

window.addEventListener('keydown', (event) => {
    if (event.repeat || gameScreen !== 'game') return;
    const k = event.key.toLowerCase();
    if (k === 'q'){

     cursor1 = 1.35;
     cursor1x = mouseX / 2
     cursor1y = mouseY / 2

     if (Math.hypot(cursor1x - note.x, cursor1y - note.y) <= note.size / 2) {
        hitSound.cloneNode().play();
        score+=1*note.multi;
        urTicks.push({offset: 1 - note.approach, alpha: 1});
        note.x = 50 + Math.random() * (canvas.width - 100);
        note.y = 50 + Math.random() * (canvas.height - 100);
        note.approach = 2.5;
     }
}
    if (k === 'w') {
        cursor2 = 1.35;
        cursor2x = canvas.width - mouseX / 2
        cursor2y = mouseY / 2
        if (Math.hypot(cursor2x - note.x, cursor2y - note.y) <= note.size / 2) {
            urTicks.push({offset: 1 - note.approach, alpha: 1});
            score+=1*note.multi;
            hitSound.cloneNode().play();
            note.x = 50 + Math.random() * (canvas.width - 100);
            note.y = 50 + Math.random() * (canvas.height - 100);
            note.approach = 2.5;
        }
}
    if (k === 'a') {
        cursor3 = 1.35;
        cursor3x = mouseX / 2
        cursor3y = canvas.height - mouseY / 2
        if (Math.hypot(cursor3x - note.x, cursor3y - note.y) <= note.size / 2) {
            score+=1*note.multi;
            urTicks.push({offset: 1 - note.approach, alpha: 1});
            hitSound.cloneNode().play();
            note.x = 50 + Math.random() * (canvas.width - 100);
            note.y = 50 + Math.random() * (canvas.height - 100);
            note.approach = 2.5;
        }
}
    if (k === 's') {
        cursor4 = 1.35;
        cursor4x = canvas.width - mouseX / 2
        cursor4y = canvas.height - mouseY / 2
        if (Math.hypot(cursor4x - note.x, cursor4y - note.y) <= note.size / 2) {
            score+=1*note.multi;
            urTicks.push({offset: 1 - note.approach, alpha: 1});
            hitSound.cloneNode().play();
            note.x = 50 + Math.random() * (canvas.width - 100);
            note.y = 50 + Math.random() * (canvas.height - 100);
            note.approach = 2.5;
        }
}
});


const circle = new Image();
circle.src = 'assets/tap.png';
const approach = new Image();
approach.src = 'assets/approach.png';

let note = {
    x: 200,
    y: 200,
    size: 128,
    approach: 2.5,
    approachspeed: 0.5,
    multi: 1
}


function animate() {
    ctx.fillStyle = 'rgb(51, 51, 53)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (gameScreen === 'menu') {
    ctx.fillStyle = 'black';
    ctx.font = 'bold 36px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Hello, World! and hello chaOSU!', canvas.width / 2, canvas.height / 2); 
    
    ctx.fillStyle = 'green';
    ctx.fillRect(start.x, start.y, start.width, start.height);
    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Arial';
    ctx.fillText(start.text, start.x + start.width / 2, start.y + start.height / 2);

    if (cursorImg.complete) {
        ctx.drawImage(cursorImg, mouseX - cursorSize / 2, mouseY - cursorSize / 2, cursorSize, cursorSize);
    }

    if (mouseX >= start.x && mouseX <= start.x + start.width && mouseY >= start.y && mouseY <= start.y + start.height && justClicked) {
        gameScreen = 'game';
        canvas.requestPointerLock();
    }
} else if (gameScreen === 'game') {

    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Score: ' + score, canvas.width - 100, 10);

    note.approach -= 0.02 * note.approachspeed;

    if (note.approach <= 0.1) {
        note.x = 50 + Math.random() * (canvas.width - 100);
        note.y = 50 + Math.random() * (canvas.height - 100);
        note.approach = 2.5;
        missSound.cloneNode().play();
    }

    const margin = Math.abs(note.approach - 1);
    if (margin <= 0.25){
        note.multi = 1;
    } else if (margin <= 0.5){
        note.multi = 0.5;
    } else {
        note.multi = 0.25;
    }
    if (circle.complete && circle.naturalWidth > 0) {
        ctx.drawImage(circle, note.x - note.size / 2, note.y - note.size / 2, note.size, note.size);
    }
    if (approach.complete && approach.naturalWidth > 0) {
        ctx.drawImage(approach, note.x - note.size * note.approach / 2, note.y - note.size * note.approach / 2, note.size * note.approach, note.size * note.approach);
    }


    cursor1 = Math.max(1, cursor1 * 0.95);
    cursor2 = Math.max(1, cursor2 * 0.95);
    cursor3 = Math.max(1, cursor3 * 0.95);
    cursor4 = Math.max(1, cursor4 * 0.95);
    if (cursorImg1.complete) {
        ctx.drawImage(cursorImg1, mouseX / 2 - (cursorSize * cursor1) / 2, mouseY / 2 - (cursorSize * cursor1) / 2, cursorSize * cursor1, cursorSize * cursor1);
    }
    if (cursorImg2.complete) {
        ctx.drawImage(cursorImg2, canvas.width - mouseX / 2 - (cursorSize * cursor2) / 2, mouseY / 2 - (cursorSize * cursor2) / 2, (cursorSize * cursor2), (cursorSize * cursor2));
    }
    if (cursorImg3.complete) {
        ctx.drawImage(cursorImg3, mouseX / 2 - (cursorSize * cursor3) / 2, canvas.height - mouseY / 2 - (cursorSize * cursor3) / 2, (cursorSize * cursor3), (cursorSize * cursor3));
    }
    if (cursorImg4.complete) {
        ctx.drawImage(cursorImg4, canvas.width - mouseX / 2 - (cursorSize * cursor4) / 2, canvas.height - mouseY / 2 - (cursorSize * cursor4) / 2, (cursorSize * cursor4), (cursorSize * cursor4));
    }
        ctx.fillStyle = "rgb(231, 210, 118)";
    ctx.fillRect((canvas.width / 2) - 120, canvas.height - 25, 240, 6);
    ctx.fillStyle = "rgb(68, 204, 125)";
    ctx.fillRect((canvas.width / 2) - 30, canvas.height - 25, 120, 6);
    ctx.fillStyle = "rgb(113, 212, 199)";
    ctx.fillRect((canvas.width / 2) - 30, canvas.height - 25, 60, 6);

    ctx.fillStyle = 'white';
    ctx.fillRect((canvas.width / 2) - 1, canvas.height - 32, 6, 20);

    for (let i = urTicks.length - 1; i >= 0; i--) {
        const tick = urTicks[i];
        const clamped = Math.max(-1, Math.min(1, tick.offset));
        const tickX = canvas.width / 2 + (clamped * 120) - 1.5;
        ctx.fillStyle = `rgba(255, 255, 255, ${tick.alpha})`;
        ctx.fillRect(tickX, canvas.height - 30, 3, 16);
        tick.alpha -= 0.0075;
        if (tick.alpha <= 0) {
            urTicks.splice(i, 1);
        }
    }
}

    justClicked = false;
    requestAnimationFrame(animate);
}
animate();