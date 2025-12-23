/* ================= NAV ACTIVE LINK ================= */
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});

/* ================= SCROLL ACTIVE SECTION ================= */
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(a => {
        a.classList.remove("active");
        if (a.getAttribute("href") === "#" + current) {
            a.classList.add("active");
        }
    });
});

/* ================= FORM VALIDATION ================= */
function submitForm() {
    const name = document.getElementById("name");
    const number = document.getElementById("number");

    if (name.value.trim() === "") {
        alert("Please enter your name");
        name.focus();
        return;
    }

    if (number.value.trim() === "") {
        alert("Please enter mobile number");
        number.focus();
        return;
    }

    if (isNaN(number.value) || number.value.length !== 10) {
        alert("Please enter valid 10 digit mobile number");
        number.focus();
        return;
    }

    alert(`Welcome to GetFit Gym, ${name.value} 💪`);

    name.value = "";
    number.value = "";
}

/* ================= SMOOTH BUTTON SCROLL ================= */
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.innerText.includes("Join")) {
            document.getElementById("contact").scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

/* ================= CARD ANIMATION ON SCROLL ================= */
const animatedCards = document.querySelectorAll(
    ".programCard, .planCard, .blogCard"
);

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transform = "translateY(0)";
            entry.target.style.opacity = "1";
        }
    });
}, {
    threshold: 0.2
});

animatedCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    observer.observe(card);
});

/* ================= NAVBAR SHADOW ON SCROLL ================= */
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 4px 20px rgba(0,0,0,0.8)";
    } else {
        nav.style.boxShadow = "none";
    }
});