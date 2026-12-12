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
    x: canvas.width / 2 - 110,
    y: canvas.height / 2 - 25,
    width: 240,
    height: 50,
    text: 'Free Play'
};
let demoButton = {
    x: canvas.width / 2 - 110,
    y: canvas.height / 2 - 90,
    width: 240,
    height: 50,
    text: 'Song Demo'
};
let tutorialButton = {
    x: canvas.width / 2 - 110,
    y: canvas.height / 2 + 40,
    width: 240,
    height: 50,
    text: 'Tutorial'
};
const logoImg = new Image();
logoImg.src = 'assets/logo.png';

let menuOpen = false;
let logo = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    size: 240,
    scale: 1,
}

let hitSound = new Audio('assets/hitnew.mp3');
let missSound = new Audio('assets/missnew.mp3');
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
    if (event.key === 'Escape' && gameScreen === 'demo') {
        song.pause();
        song.currentTime = 0;
        gameScreen = 'menu';
        document.exitPointerLock();
        return;
    }
    if (event.repeat || (gameScreen !== 'game' && gameScreen !== 'tutorial' && gameScreen !== 'demo')) return;
    const k = event.key.toLowerCase();
    if (gameScreen === 'demo') {
        let cursorX = 0;
        let cursorY = 0;

        if (k === 'q') {
            cursor1 = 1.35;
            cursorX = mouseX / 2;
            cursorY = mouseY / 2;
        }
        else if (k === 'w') {
            cursor2 = 1.35;
            cursorX = canvas.width - mouseX / 2;
            cursorY = mouseY / 2;
        }
        else if (k === 'a') {
            cursor3 = 1.35;
            cursorX = mouseX / 2;
            cursorY = canvas.height - mouseY / 2;
        }
        else if (k === 's') {
            cursor4 = 1.35;
            cursorX = canvas.width - mouseX / 2;
            cursorY = canvas.height - mouseY / 2;
        }
        else return;

        const t = song.currentTime;
        const target = tutorialChart.find(note => !note.hit && !note.missed && Math.abs(note.time - t) <= 0.25 && Math.hypot(cursorX - note.x, cursorY - note.y) <= note.size / 2);
        if (target) {
            target.hit = true;
            hitSound.cloneNode().play();
            const diff = Math.abs(target.time - t);
            // if (diff <= 0.1) {
            //     score += 1;
            // } else if (diff <= 0.2) {
            //     score += 0.5;
            // } else {
            //     score += 0.25;
            // }
            score += (diff <= 0.1 ? 1 : diff <= 0.2 ? 0.5 : 0.25) * songSpeed;
            urTicks.push({offset: (t - target.time) / 0.25, alpha: 1});
            
        }
        return;


    }
    if (gameScreen === 'tutorial'){
        const step = tutorialSteps[tutorialStep];
        if (k !== step.key) return;

        let cursorX = 0;
        let cursorY = 0;

        if (k === 'q') {
            cursor1 = 1.35;
            cursorX = mouseX / 2;
            cursorY = mouseY / 2;
        }
        if (k === 'w') {
            cursor2 = 1.35;
            cursorX = canvas.width - mouseX / 2;
            cursorY = mouseY / 2;
        }
        if (k === 'a') {
            cursor3 = 1.35;
            cursorX = mouseX / 2;
            cursorY = canvas.height - mouseY / 2;
        }
        if (k === 's') {
            cursor4 = 1.35;
            cursorX = canvas.width - mouseX / 2;
            cursorY = canvas.height - mouseY / 2;
        }


        if (Math.hypot(cursorX - step.x, cursorY - step.y) <= note.size / 2) {
            hitSound.cloneNode().play();
            tutorialStep++;
            if (tutorialStep >= tutorialSteps.length) {
                gameScreen = 'game';
            }
            
        }
        return;
    }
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

let tutorialStep = 0;
const tutorialSteps = [
    {key: 'q', x: 200, y: 150, label: 'Press Q to hit using top left cursor'},
    {key: 'w', x: 600, y: 150, label: 'Press W to hit using top right cursor'},
    {key: 'a', x: 200, y: 450, label: 'Press A to hit using bottom left cursor'},
    {key: 's', x: 600, y: 450, label: 'Press S to hit using bottom right cursor'},
]

const song = new Audio('assets/song.mp3'); // sorry if this is garbage :skull:
const BPM = 120;
const secondsPerBeat = 60 / BPM;
const chartOffset = 0;
let songSpeed = 1;
const tutorialChart = [
    {beat: 0.532, x: 200, y: 450},
    {beat: 1.032, x: 130, y: 150},
    {beat: 1.282, x: 690, y: 150},
    {beat: 1.532, x: 700, y: 430},
    {beat: 2.032, x: 140, y: 480},
    {beat: 2.532, x: 650, y: 150},
    {beat: 3.032, x: 80, y: 150},
    {beat: 3.532, x: 700, y: 410},
    {beat: 4.032, x: 725, y: 170},
    {beat: 4.532, x: 140, y: 170},
    {beat: 5.032, x: 720, y: 400},
    {beat: 5.532, x: 70, y: 375},
    {beat: 6.032, x: 725, y: 180},
    {beat: 6.532, x: 75, y: 160},
    {beat: 7.282, x: 75, y: 160},
    {beat: 7.782, x: 725, y: 480},
    {beat: 8.282, x: 75, y: 100},
    {beat: 8.782, x: 670, y: 480},
    {beat: 9.282, x: 200, y: 130},
    {beat: 9.782, x: 150, y: 450},
    {beat: 10.282, x: 676, y: 450},
    {beat: 10.782, x: 150, y: 200},
    {beat: 11.282, x: 580, y: 400},
    {beat: 11.782, x: 200, y: 150},
    {beat: 13.782, x: 600, y: 375},
].map(n => ({...n, size: 128, time: n.beat + chartOffset, hit: false, missed: false}));
const approachSpeed = 0.85;

function animate() {
    ctx.fillStyle = 'rgb(51, 51, 53)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (gameScreen === 'menu') {
    // ctx.fillStyle = 'black';
    // ctx.font = 'bold 36px Arial';
    // ctx.textAlign = 'center';
    // ctx.textBaseline = 'middle';
    // ctx.fillText('Hello, World! and hello kaosu', canvas.width / 2, canvas.height / 2); 
    
    // ctx.fillStyle = 'green';
    // ctx.fillRect(start.x, start.y, start.width, start.height);
    // ctx.fillStyle = 'white';
    // ctx.font = 'bold 24px Arial';
    // ctx.fillText(start.text, start.x + start.width / 2, start.y + start.height / 2);


    // if (mouseX >= start.x && mouseX <= start.x + start.width && mouseY >= start.y && mouseY <= start.y + start.height && justClicked) {
    //     gameScreen = 'game';
    //     canvas.requestPointerLock();
    // }

    const logoXEnd = menuOpen ? canvas.width / 2 - 110 : canvas.width / 2;
    const logoXStart = menuOpen ? logoXEnd + 80 : canvas.width / 2 - start.width / 2;

    logo.x += (logoXEnd - logo.x) * 0.1;
    demoButton.x += (logoXStart - demoButton.x) * 0.1;
    start.x += (logoXStart - start.x) * 0.1;
    tutorialButton.x += (logoXStart - tutorialButton.x) * 0.1;
    
    const speedY = tutorialButton.y + 65;
    const slowerBox = {x: tutorialButton.x,
        y: speedY,
        width: 50,
        height: 40};
    const fasterBox = {
        x: tutorialButton.x + tutorialButton.width - 50,
        y: speedY,
        width: 50,
        height: 40
    }
    const box = (button) => mouseX >= button.x && mouseX <= button.x + button.width && mouseY >= button.y && mouseY <= button.y + button.height;
    const hoveringLogo = Math.hypot(mouseX - logo.x, mouseY - logo.y) <= logo.size / 2;
    const hoveringDemo = menuOpen && !hoveringLogo && mouseX >= demoButton.x && mouseX <= demoButton.x + demoButton.width && mouseY >= demoButton.y && mouseY <= demoButton.y + demoButton.height;
    const hoveringStart = menuOpen && !hoveringLogo && !hoveringDemo && mouseX >= start.x && mouseX <= start.x + start.width && mouseY >= start.y && mouseY <= start.y + start.height;
    const hoveringTutorial = menuOpen && !hoveringLogo && !hoveringDemo && !hoveringStart && mouseX >= tutorialButton.x && mouseX <= tutorialButton.x + tutorialButton.width && mouseY >= tutorialButton.y && mouseY <= tutorialButton.y + tutorialButton.height;
    const slower = menuOpen && !hoveringLogo && !hoveringDemo && !hoveringStart && !hoveringTutorial && box(slowerBox);
    const faster = menuOpen && !hoveringLogo && !hoveringDemo && !hoveringStart && !hoveringTutorial && box(fasterBox);
    const logoScale = hoveringLogo ? 1.06 : 1;
    logo.scale += (logoScale - logo.scale) * 0.1;

    if (menuOpen || start.x > logo.x){
        ctx.fillStyle = hoveringStart ? 'rgb(4, 0, 255)' : 'rgb(0, 16, 107)';
        ctx.fillRect(start.x, start.y, start.width, start.height);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(start.text, start.x + start.width / 2, start.y + start.height / 2);
        ctx.fillStyle = hoveringTutorial ? 'rgb(4, 0, 255)' : 'rgb(0, 16, 107)';
        ctx.fillRect(tutorialButton.x, tutorialButton.y, tutorialButton.width, tutorialButton.height);
        ctx.fillStyle = hoveringDemo ? 'rgb(4, 0, 255)' : 'rgb(0, 16, 107)';
        ctx.fillRect(demoButton.x, demoButton.y, demoButton.width, demoButton.height);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(demoButton.text, demoButton.x + demoButton.width / 2, demoButton.y + demoButton.height / 2);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tutorialButton.text, tutorialButton.x + tutorialButton.width / 2, tutorialButton.y + tutorialButton.height / 2);

        ctx.fillStyle = slower ? 'rgb(4, 0, 255)' : 'rgb(0, 16, 107)';
        ctx.fillRect(slowerBox.x, slowerBox.y, slowerBox.width, slowerBox.height);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('-', slowerBox.x + slowerBox.width / 2, slowerBox.y + slowerBox.height / 2);
        ctx.fillStyle = faster ? 'rgb(4, 0, 255)' : 'rgb(0, 16, 107)';
        ctx.fillRect(fasterBox.x, fasterBox.y, fasterBox.width, fasterBox.height);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', fasterBox.x + fasterBox.width / 2, fasterBox.y + fasterBox.height / 2);
        ctx.fillText(songSpeed.toFixed(1) + 'x', slowerBox.x + slowerBox.width + 60, slowerBox.y + slowerBox.height / 2);
    }
    const logoSize = logo.size * logo.scale;

    if (logoImg.complete) {
        ctx.drawImage(logoImg, logo.x - logoSize / 2, logo.y - logoSize / 2, logoSize, logoSize);
    }

    if (justClicked){
        if(hoveringLogo){
            menuOpen = !menuOpen;
        } else if (hoveringStart) {
            gameScreen = 'game';
            canvas.requestPointerLock();
        } else if (slower) {
            songSpeed = Math.max(0.1, songSpeed - 0.1);
        } else if (faster) {
            songSpeed = Math.min(2, songSpeed + 0.1);
        } else if (hoveringTutorial) {
            tutorialStep = 0;
            gameScreen = 'tutorial';
            canvas.requestPointerLock();
        } else if (hoveringDemo) {
            for (const note of tutorialChart) {
                note.hit = false;
                note.missed = false;
            }
            score = 0;
            urTicks = [];
            song.currentTime = 0;
            song.playbackRate = songSpeed;
            song.play().catch(err => console.error('song failed:', err));
            gameScreen = 'demo';
            canvas.requestPointerLock();
        }
    }
        if (cursorImg.complete) {
        ctx.drawImage(cursorImg, mouseX - cursorSize / 2, mouseY - cursorSize / 2, cursorSize, cursorSize);
    }
} else if (gameScreen === 'tutorial') {
    const step = tutorialSteps[tutorialStep];

    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(step.label, canvas.width / 2, 50);

    if (circle.complete && circle.naturalWidth > 0) {
        ctx.drawImage(circle, step.x - note.size / 2, step.y - note.size / 2, note.size, note.size);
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
} else if (gameScreen === 'demo') {
        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('Score: ' + score, canvas.width - 400, 10);

        const time = song.currentTime;
        for (const note of tutorialChart) {
            if (note.hit || note.missed) continue;
            if (time > note.time + 0.25) {
                note.missed = true;
                missSound.cloneNode().play();
                continue;
            }
            if (time >= note.time - approachSpeed) {
                const scale = Math.max(0.5, 1 + ((note.time - time) / approachSpeed) * 1.5);
                if (circle.complete && circle.naturalWidth > 0) {
                    ctx.drawImage(circle, note.x - note.size / 2, note.y - note.size / 2, note.size, note.size);
                }
                if (approach.complete && approach.naturalWidth > 0) {
                    ctx.drawImage(approach, note.x - note.size * scale / 2, note.y - note.size * scale / 2, note.size * scale, note.size * scale);
                }
            }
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
    ctx.fillRect((canvas.width / 2) - 60, canvas.height - 25, 120, 6);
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

            if (song.ended) {
                gameScreen = 'menu';
                document.exitPointerLock();
            }
}else if (gameScreen === 'game') {

    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Score: ' + score, canvas.width - 400, 10);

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
    ctx.fillRect((canvas.width / 2) - 60, canvas.height - 25, 120, 6);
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