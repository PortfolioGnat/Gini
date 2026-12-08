/* ========================================
   FLOATING MONEY ANIMATION
   Gini Portfolio
   Dense, continuous screen-wide animation
======================================== */

(() => {
    "use strict";

    const MAX_PARTICLES = 100;
    const SPAWN_INTERVAL = 0.16;

    const COLORS = [
        "#B99A55",
        "#D6BD83",
        "#416B4B",
        "#587D59"
    ];

    const canvas = document.createElement("canvas");
    canvas.id = "gini-money-animation";
    canvas.setAttribute("aria-hidden", "true");

    Object.assign(canvas.style, {
        position: "fixed",
        inset: "0",
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: "0"
    });

    function initialize() {
        if (!document.body) return;

        document.body.prepend(canvas);

        const context = canvas.getContext("2d");
        if (!context) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let pixelRatio = 1;

        let particles = [];
        let previousTime = null;
        let spawnAccumulator = 0;

        // ========================================
        // CANVAS RESIZING
        // ========================================

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;

            pixelRatio = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            canvas.width = Math.round(width * pixelRatio);
            canvas.height = Math.round(height * pixelRatio);

            context.setTransform(
                pixelRatio,
                0,
                0,
                pixelRatio,
                0,
                0
            );
        }

        // ========================================
        // CREATE DOLLAR SIGN PARTICLES
        // ========================================

        function createParticle(initial = false) {
            const size = 13 + Math.random() * 23;
            const lifetime = 10 + Math.random() * 12;

            return {
                x: Math.random() * width,

                y: initial
                    ? Math.random() * height
                    : height + size,

                size,

                color: COLORS[
                    Math.floor(Math.random() * COLORS.length)
                ],

                opacity: 0.40 + Math.random() * 0.50,

                life: initial
                    ? Math.random() * lifetime * 0.65
                    : 0,

                maxLife: lifetime,

                speedY: 12 + Math.random() * 25,
                speedX: (Math.random() - 0.5) * 22,

                wobble: Math.random() * Math.PI * 2,
                wobbleSpeed: 0.5 + Math.random() * 1.5,

                rotation: (Math.random() - 0.5) * 0.55,
                rotationSpeed: (Math.random() - 0.5) * 0.2
            };
        }

        // ========================================
        // DRAW DOLLAR SIGNS
        // ========================================

        function drawParticle(particle) {
            const progress = particle.life / particle.maxLife;

            const fadeIn = Math.min(progress * 3, 1);
            const fadeOut = Math.min((1 - progress) * 3, 1);

            const alpha = Math.max(
                0,
                Math.min(1, particle.opacity * fadeIn * fadeOut)
            );

            if (alpha <= 0.01) return;

            const wobbleX = Math.sin(
                particle.wobble +
                particle.life * particle.wobbleSpeed
            ) * 14;

            const centerX = particle.x + wobbleX;

            context.save();

            context.translate(centerX, particle.y);
            context.rotate(particle.rotation);

            context.globalAlpha = alpha;
            context.fillStyle = particle.color;

            context.font = `bold ${particle.size}px Georgia, serif`;
            context.textAlign = "center";
            context.textBaseline = "middle";

            context.shadowColor = particle.color;
            context.shadowBlur = 7;

            context.fillText("$", 0, 0);

            context.restore();
        }

        // ========================================
        // UPDATE PARTICLES
        // ========================================

        function updateParticle(particle, delta) {
            particle.life += delta;

            particle.y -= particle.speedY * delta;
            particle.x += particle.speedX * delta;

            particle.rotation += particle.rotationSpeed * delta;

            return (
                particle.life < particle.maxLife &&
                particle.y > -60 &&
                particle.x > -90 &&
                particle.x < width + 90
            );
        }

        // ========================================
        // MAIN ANIMATION LOOP
        // ========================================

        function animate(time) {
            try {
                const delta = previousTime === null
                    ? 0
                    : Math.min(
                        Math.max((time - previousTime) / 1000, 0),
                        0.05
                    );

                previousTime = time;

                context.clearRect(0, 0, width, height);

                if (document.hidden) {
                    previousTime = null;
                    return;
                }

                // Continuously create new dollar signs.
                spawnAccumulator += delta;

                while (
                    spawnAccumulator >= SPAWN_INTERVAL &&
                    particles.length < MAX_PARTICLES
                ) {
                    spawnAccumulator -= SPAWN_INTERVAL;
                    particles.push(createParticle());
                }

                // Update and draw all particles.
                particles = particles.filter(particle => {
                    const alive = updateParticle(particle, delta);

                    if (alive) {
                        drawParticle(particle);
                    }

                    return alive;
                });

            } catch (error) {
                console.warn(
                    "Gini money animation error:",
                    error
                );

            } finally {
                window.requestAnimationFrame(animate);
            }
        }

        // ========================================
        // INITIALIZE ANIMATION
        // ========================================

        resizeCanvas();

        // Fill the screen immediately.
        for (let i = 0; i < MAX_PARTICLES; i++) {
            particles.push(createParticle(true));
        }

        window.addEventListener(
            "resize",
            resizeCanvas,
            { passive: true }
        );

        window.requestAnimationFrame(animate);
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initialize,
            { once: true }
        );
    } else {
        initialize();
    }

})();
