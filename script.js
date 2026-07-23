/* ==========================================
   ROMANTIC APOLOGY JAVASCRIPT FOR MY BACHU, BABY GIRL
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Initialize Lucide Icons
    if (window.lucide) {
        lucide.createIcons();
    }

    // 2. Generate 1,000 Apologies Dynamically
    init1000Sorries();

    // 3. Setup Floating Heart Background Canvas
    initHeartCanvas();

    // 4. Setup Audio Synth Melody Player
    initAudioPlayer();

    // 5. Setup "Will You Forgive Me?" Game
    initForgiveGame();

    // 6. Setup Modal Controls
    initModal();
});

/* --------------------------------------------------
   1,000 SORRIES GENERATOR
-------------------------------------------------- */
function init1000Sorries() {
    const sorryGrid = document.getElementById('sorryGrid');
    const counterNumber = document.getElementById('counterNumber');
    const searchInput = document.getElementById('sorrySearch');
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    const scrollToBottomBtn = document.getElementById('scrollToBottomBtn');

    if (!sorryGrid) return;

    const phrases = [
        "I am so sorry, my dearest bachu, baby girl ❤️",
        "I promise it will never happen again 🌸",
        "Please forgive me, my love 💕",
        "Your smile is my whole world ✨",
        "I am truly, deeply sorry my bachu, baby girl 🥺",
        "I love you more than words can say 💖",
        "You mean everything to me 🌹",
        "Sending you 1,000 hugs and kisses 😘",
        "I hate seeing you upset 💔",
        "You are my princess forever 👑",
        "I promise to always listen to you 🤝",
        "I am so sorry from the bottom of my heart 💗"
    ];

    const fragment = document.createDocumentFragment();

    for (let i = 1; i <= 1000; i++) {
        const item = document.createElement('div');
        item.className = 'sorry-item';
        item.dataset.index = i;

        const phrase = phrases[(i - 1) % phrases.length];

        item.innerHTML = `
            <span class="sorry-num">#${i}</span>
            <span class="sorry-text">${phrase}</span>
        `;

        fragment.appendChild(item);
    }

    sorryGrid.appendChild(fragment);

    // Counter animation as user scrolls
    let currentCount = 0;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const idx = parseInt(entry.target.dataset.index);
                if (idx > currentCount) {
                    currentCount = idx;
                    if (counterNumber) counterNumber.textContent = currentCount.toLocaleString();
                }
            }
        });
    }, { root: sorryGrid, threshold: 0.1 });

    document.querySelectorAll('.sorry-item').forEach(item => observer.observe(item));

    // Search filter
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const items = sorryGrid.querySelectorAll('.sorry-item');

        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(query)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });

    // Jump Buttons
    scrollToTopBtn.addEventListener('click', () => {
        sorryGrid.scrollTo({ top: 0, behavior: 'smooth' });
    });

    scrollToBottomBtn.addEventListener('click', () => {
        sorryGrid.scrollTo({ top: sorryGrid.scrollHeight, behavior: 'smooth' });
    });
}

/* --------------------------------------------------
   FLOATING HEART CANVAS ANIMATION
-------------------------------------------------- */
function initHeartCanvas() {
    const canvas = document.getElementById('heartCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 35;

    class HeartParticle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = height + Math.random() * 100;
            this.size = Math.random() * 14 + 10;
            this.speedY = Math.random() * 1.5 + 0.8;
            this.speedX = Math.sin(Math.random() * Math.PI) * 1;
            this.opacity = Math.random() * 0.5 + 0.3;
            this.color = Math.random() > 0.3 ? '#ff4b72' : '#ff7597';
            this.angle = Math.random() * 360;
            this.spin = (Math.random() - 0.5) * 2;
        }

        update() {
            this.y -= this.speedY;
            this.x += Math.sin(this.y * 0.01) * 0.8;
            this.angle += this.spin;

            if (this.y < -30) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.angle * Math.PI) / 180);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;

            // Draw Heart Path
            ctx.beginPath();
            const topCurveHeight = this.size * 0.3;
            ctx.moveTo(0, topCurveHeight);
            ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
            ctx.bezierCurveTo(-this.size / 2, (this.size + topCurveHeight) / 2, 0, this.size, 0, this.size);
            ctx.bezierCurveTo(0, (this.size + topCurveHeight) / 2, this.size / 2, (this.size + topCurveHeight) / 2, this.size / 2, topCurveHeight);
            ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
            ctx.closePath();
            ctx.fill();

            ctx.restore();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new HeartParticle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    animate();
}

/* --------------------------------------------------
   YOUTUBE & WEB AUDIO ROMANTIC MUSIC PLAYER
-------------------------------------------------- */
function initAudioPlayer() {
    const musicBtn = document.getElementById('musicToggleBtn');
    const musicText = document.getElementById('musicBtnText');
    const iframe = document.getElementById('ytAudioFrame');
    let isPlaying = false;
    let audioCtx = null;
    let timerId = null;

    const notes = [
        261.63, 329.63, 392.00, 523.25,
        220.00, 261.63, 329.63, 440.00,
        174.61, 220.00, 261.63, 349.23,
        196.00, 246.94, 293.66, 392.00
    ];

    function playSynthFallback() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        let step = 0;
        timerId = setInterval(() => {
            if (!isPlaying) return;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(notes[step % notes.length], audioCtx.currentTime);
            gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 1.2);
            step++;
        }, 600);
    }

    musicBtn.addEventListener('click', () => {
        if (!isPlaying) {
            isPlaying = true;
            musicText.textContent = "Song Playing 🎶 (Click to Pause)";
            musicBtn.style.background = "var(--primary-rose)";

            // Command YouTube IFrame to play
            if (iframe && iframe.contentWindow) {
                iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
            }
            playSynthFallback();
        } else {
            isPlaying = false;
            musicText.textContent = "Play Song 🎵";
            musicBtn.style.background = "rgba(255, 75, 114, 0.2)";

            // Command YouTube IFrame to pause
            if (iframe && iframe.contentWindow) {
                iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
            }
            if (timerId) clearInterval(timerId);
        }
    });
}


/* --------------------------------------------------
   "WILL YOU FORGIVE ME?" GAME
-------------------------------------------------- */
function initForgiveGame() {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const funnyResponse = document.getElementById('funnyResponse');
    const gameEmoji = document.getElementById('gameEmoji');
    const modal = document.getElementById('successModal');

    const funnyPhrases = [
        "Nice try! But NO is not an option! 😜",
        "Oops! Can't click me! 🙈",
        "Pretty please my bachu, baby girl? 🥺",
        "Are you really sure? Try again! 💕",
        "Look how sorry I am! 💖",
        "Only YES is allowed! 😘",
        "You know you want to forgive me! 😉"
    ];

    let noClickCount = 0;

    noBtn.addEventListener('mouseover', moveNoButton);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveNoButton();
    });
    noBtn.addEventListener('click', moveNoButton);


    function moveNoButton() {
        noClickCount++;
        
        // Pick random funny text
        const randomPhrase = funnyPhrases[Math.floor(Math.random() * funnyPhrases.length)];
        funnyResponse.textContent = randomPhrase;
        gameEmoji.textContent = "🥺👉👈";

        // Make YES button grow bigger each time she tries to click NO!
        const scale = 1 + (noClickCount * 0.12);
        yesBtn.style.transform = `scale(${scale})`;

        // Random teleport inside parent container
        const parent = noBtn.parentElement;
        const parentRect = parent.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();

        const maxX = parentRect.width - btnRect.width - 20;
        const maxY = 150; // allow floating around

        const randomX = (Math.random() - 0.5) * maxX;
        const randomY = (Math.random() - 0.5) * maxY;

        noBtn.style.position = 'relative';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
    }

    // YES BUTTON CLICK (VICTORY!)
    yesBtn.addEventListener('click', () => {
        // Trigger Canvas Confetti
        if (window.confetti) {
            confetti({
                particleCount: 150,
                spread: 100,
                origin: { y: 0.6 }
            });
            setTimeout(() => {
                confetti({
                    particleCount: 200,
                    spread: 120,
                    origin: { y: 0.4 }
                });
            }, 300);
        }

        // Show Modal
        modal.classList.remove('hidden');
    });
}

/* --------------------------------------------------
   MODAL CONTROLS
-------------------------------------------------- */
function initModal() {
    const modal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
}
