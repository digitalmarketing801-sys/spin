const wheelCanvas = document.getElementById('wheelCanvas');
const spinButton = document.getElementById('spinButton');
const ctx = wheelCanvas.getContext('2d');

const segments = [
    { text: 'Prize 1', color: '#FFD700' },
    { text: 'Prize 2', color: '#FF6347' },
    { text: 'Prize 3', color: '#ADFF2F' },
    { text: 'Prize 4', color: '#1E90FF' },
    { text: 'Prize 5', color: '#DA70D6' },
    { text: 'Prize 6', color: '#FFA500' }
];

const PI2 = 2 * Math.PI;
const radius = wheelCanvas.width / 2;
const segmentAngle = PI2 / segments.length;

let currentRotation = 0;
let isSpinning = false;

function drawWheel() {
    ctx.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);

    segments.forEach((segment, i) => {
        const startAngle = i * segmentAngle;
        const endAngle = (i + 1) * segmentAngle;

        ctx.beginPath();
        ctx.arc(radius, radius, radius, startAngle, endAngle);
        ctx.lineTo(radius, radius);
        ctx.closePath();

        ctx.fillStyle = segment.color;
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.translate(radius, radius);
        ctx.rotate(startAngle + segmentAngle / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = 'white';
        ctx.font = '20px Arial';
        ctx.fillText(segment.text, radius - 10, 10);
        ctx.restore();
    });
}

function spinWheel() {
    if (isSpinning) return;
    isSpinning = true;

    const spinDuration = 5000; // 5 seconds
    const minRotations = 5; // Minimum 5 full rotations
    const maxRotations = 10; // Maximum 10 full rotations
    const extraRotation = Math.random() * PI2; // Spin to a random point

    const targetRotation = currentRotation + (minRotations + Math.random() * (maxRotations - minRotations)) * PI2 + extraRotation;

    const startTime = performance.now();

    function animateSpin() {
        const elapsedTime = performance.now() - startTime;
        const progress = Math.min(elapsedTime / spinDuration, 1);

        // Ease out function
        const easeOutProgress = 1 - Math.pow(1 - progress, 3); 
        
        currentRotation = targetRotation * easeOutProgress;
        
        ctx.save();
        ctx.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);
        ctx.translate(radius, radius);
        ctx.rotate(currentRotation);
        ctx.translate(-radius, -radius);
        drawWheel();
        ctx.restore();

        if (progress < 1) {
            requestAnimationFrame(animateSpin);
        } else {
            isSpinning = false;
            const winningSegmentIndex = Math.floor((PI2 - (currentRotation % PI2)) / segmentAngle) % segments.length;
            const winningSegment = segments[winningSegmentIndex];
            alert(`You won: ${winningSegment.text}`);
        }
    }

    requestAnimationFrame(animateSpin);
}

spinButton.addEventListener('click', spinWheel);

drawWheel();
