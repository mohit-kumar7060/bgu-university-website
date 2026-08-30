```javascript
// ==========================================
// BHAGWANT GLOBAL UNIVERSITY
// MAIN JAVASCRIPT
// ==========================================


// ==========================================
// MOBILE MENU
// ==========================================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("active");

    });

}


// ==========================================
// CLOSE MOBILE MENU
// ==========================================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbar) {
            navbar.classList.remove("active");
        }

    });

});


// ==========================================
// CONTACT FORM
// ==========================================

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            alert(
                "Thank you for contacting Bhagwant Global University!"
            );

            contactForm.reset();

        }
    );

}


// ==========================================
// SMOOTH SCROLL
// ==========================================

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId =
            this.getAttribute("href");

        if (
            targetId &&
            targetId.startsWith("#")
        ) {

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }

    });

});


// ==========================================
// SCROLL REVEAL
// ==========================================

const sections =
    document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {

    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    sections.forEach(function (section) {

        observer.observe(section);

    });

}


// ==========================================
// ACTIVE NAVIGATION
// ==========================================

const allSections =
    document.querySelectorAll("section[id]");

const navigationLinks =
    document.querySelectorAll(".navbar a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    allSections.forEach(function (section) {

        const sectionTop =
            section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});


// ==========================================
// PAGE LOAD
// ==========================================

window.addEventListener("load", function () {

    console.log(
        "Bhagwant Global University website loaded successfully."
    );

});
```
