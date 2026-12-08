/* ========================================
   MOBILE COLLAPSIBLE NAVIGATION
   Gini Portfolio
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const mobileMenuButton = document.getElementById(
        "mobile-menu-toggle"
    );

    const mobileSidebar = document.querySelector(
        "nav.sidebar"
    );

    const mobileBackdrop = document.getElementById(
        "mobile-nav-backdrop"
    );

    if (!mobileMenuButton || !mobileSidebar || !mobileBackdrop) {
        return;
    }

    const mobileNavigationLinks = document.querySelectorAll(
        "nav.sidebar a"
    );

    // Open the mobile navigation drawer
    function openMobileMenu() {
        mobileSidebar.classList.add("mobile-open");
        mobileBackdrop.classList.add("visible");

        document.body.classList.add("mobile-menu-active");

        mobileMenuButton.setAttribute("aria-expanded", "true");
        mobileMenuButton.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        mobileMenuButton.innerHTML = "&times;";
    }

    // Close the mobile navigation drawer
    function closeMobileMenu() {
        mobileSidebar.classList.remove("mobile-open");
        mobileBackdrop.classList.remove("visible");

        document.body.classList.remove("mobile-menu-active");

        mobileMenuButton.setAttribute("aria-expanded", "false");
        mobileMenuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        mobileMenuButton.innerHTML = "&#9776;";
    }

    // Toggle the navigation drawer
    mobileMenuButton.addEventListener("click", () => {

        const menuIsOpen = mobileSidebar.classList.contains(
            "mobile-open"
        );

        if (menuIsOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }

    });

    // Close when a navigation link is selected
    mobileNavigationLinks.forEach(link => {

        link.addEventListener("click", () => {
            closeMobileMenu();
        });

    });

    // Close when the backdrop is clicked
    mobileBackdrop.addEventListener(
        "click",
        closeMobileMenu
    );

    // Close with the Escape key
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });

    // Close if the screen becomes desktop-sized
    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMobileMenu();
        }

    });

});
