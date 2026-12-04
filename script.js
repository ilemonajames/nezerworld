/* =====================================================
   NEZER WORLD LTD
   MAIN JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";


    /* =================================================
       1. NAVBAR SCROLL EFFECT
    ================================================= */

    const header = document.querySelector(".site-header");


    function handleNavbarScroll() {

        if (!header) return;

        if (window.scrollY > 30) {

            header.classList.add("is-scrolled");

        } else {

            header.classList.remove("is-scrolled");

        }

    }


    window.addEventListener("scroll", handleNavbarScroll, {
        passive: true
    });

    handleNavbarScroll();



    /* =================================================
       2. MOBILE NAVIGATION
    ================================================= */

    const navigation = document.querySelector("#primaryNavigation");

    const navigationLinks = document.querySelectorAll(
        "#primaryNavigation .nav-link, #primaryNavigation .nav-contact-btn"
    );


    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (
                window.innerWidth < 992 &&
                navigation &&
                navigation.classList.contains("show")
            ) {

                const bootstrapCollapse =
                    bootstrap.Collapse.getOrCreateInstance(navigation);

                bootstrapCollapse.hide();

            }

        });

    });



    /* =================================================
       3. SCROLL REVEAL ANIMATIONS
    ================================================= */

    const revealSelectors = [

        ".hero-content",
        ".hero-image-wrapper",
        ".highlight-item",
        ".about-image-wrapper",
        ".about-content",
        ".section-header",
        ".service-card",
        ".property-promo-content",
        ".property-promo-image",
        ".why-section .col-lg-5",
        ".why-card",
        ".logistics-section .col-lg-6",
        ".contact-cta-wrapper",
        ".site-footer .row > div"

    ];


    const revealElements = document.querySelectorAll(
        revealSelectors.join(",")
    );


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if ("IntersectionObserver" in window && !reducedMotion) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("nw-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }

        );


        revealElements.forEach(function (element) {

            element.classList.add("nw-reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("nw-visible");

        });

    }



    /* =================================================
       4. CURRENT YEAR
    ================================================= */

    const yearElement = document.querySelector("#currentYear");


    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }



    /* =================================================
       5. CONSOLE MESSAGE
    ================================================= */

    console.log("Nezer World Ltd website loaded successfully.");

});