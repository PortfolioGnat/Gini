/* ========================================
   FLOATING MONEY ANIMATION
   Gini Portfolio
   ======================================== */

(() => {
    "use strict";

    const MAX_PARTICLES = 35;
    const SPAWN_INTERVAL = 0.65;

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

        function createParticle() {
            const size = 12 + Math.random() * 19;

            return {
                x: Math.random() * width,
                y: height + size,

                size,

                color: COLORS[
                    Math.floor(Math.random() * COLORS.length)
                ],

                opacity: 0.35 + Math.random() * 0.45,

                life: 0,
                maxLife: 9 + Math.random() * 9,

                speedY: 12 + Math.random() * 23,
                speedX: (Math.random() - 0.5) * 15,

                wobble: Math.random() * Math.PI * 2,
                wobbleSpeed: 0.5 + Math.random() * 1.2,

                rotation: (Math.random() - 0.5) * 0.35,
                rotationSpeed: (Math.random() - 0.5) * 0.15
            };
        }

        // ========================================
        // DRAW DOLLAR SIGN
        // ========================================

        function drawParticle(particle) {
            const progress = particle.life / particle.maxLife;

            // Fade in at the beginning and fade out at the end.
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
            ) * 12;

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
            context.shadowBlur = 5;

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
                particle.y > -50 &&
                particle.x > -80 &&
                particle.x < width + 80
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

                // Stop creating particles while the page is hidden.
                if (document.hidden) {
                    previousTime = null;
                    return;
                }

                // Generate new dollar signs gradually.
                spawnAccumulator += delta;

                while (
                    spawnAccumulator >= SPAWN_INTERVAL &&
                    particles.length < MAX_PARTICLES
                ) {
                    spawnAccumulator -= SPAWN_INTERVAL;
                    particles.push(createParticle());
                }

                // Update and draw existing particles.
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
        // INITIALIZE
        // ========================================

        resizeCanvas();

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
