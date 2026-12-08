/* ========================================
   SCROLL REVEAL ANIMATION
   Gini Portfolio
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const main = document.querySelector("main");

    if (!main) return;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // ========================================
    // FIND GINI CONTENT SECTIONS
    // ========================================

    function getSections() {
        return main.querySelectorAll("section");
    }

    // ========================================
    // ACCESSIBILITY
    // ========================================

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        getSections().forEach(section => {
            section.classList.add("is-visible");
        });

        return;
    }

    // Activate the reveal styling.
    document.documentElement.classList.add("reveal-ready");

    // ========================================
    // SCROLL REVEAL OBSERVER
    // ========================================

    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Reveal the section when it enters the screen.
                    entry.target.classList.add("is-visible");
                } else {
                    // Hide the section when it leaves the screen.
                    entry.target.classList.remove("is-visible");
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    // ========================================
    // OBSERVE CONTENT SECTIONS
    // ========================================

    function observeSections() {
        getSections().forEach(section => {
            if (section.dataset.revealObserved !== "true") {
                section.dataset.revealObserved = "true";
                revealObserver.observe(section);
            }
        });
    }

    // Observe the initial Gini page sections.
    observeSections();

    // ========================================
    // DETECT NEW CONTENT
    // ========================================

    const contentObserver = new MutationObserver(() => {
        observeSections();
    });

    contentObserver.observe(main, {
        childList: true,
        subtree: true
    });

});
