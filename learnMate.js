const text = "Welcome to LearnMate, your ultimate learning companion! Whether you're a student, a professional, or just someone eager to expand your knowledge, Learn Mate is here to help you achieve your learning goals. With a wide range of courses, interactive lessons, and personalized learning paths, Learn Mate makes education accessible and enjoyable for everyone. Join our community of learners today and start your journey towards mastering new skills and subjects!";

const typingElement = document.getElementById("typing-text");
let index = 0;
const speed = 50;

function typeWriter() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, speed);
    }
}

function setupStartScroll() {
    const startBtn = document.getElementById('start');
    const nav = document.querySelector('nav');
    const plans = document.getElementById('plans');
    if (!startBtn || !plans) return;
    startBtn.addEventListener('click', function (e) {
        e.preventDefault();
        const navHeight = nav ? nav.offsetHeight : 0;
        const offset = 10; // extra spacing below nav
        const top = plans.getBoundingClientRect().top + window.pageYOffset - navHeight - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
}

function setupDarkMode() {
    const toggle = document.querySelector('nav i.fa-moon, nav i.fas.fa-moon');
    const body = document.body;
    const saved = localStorage.getItem('dark-mode');
    if (saved === 'on') body.classList.add('dark');

    if (!toggle) return;
    toggle.style.cursor = 'pointer';
    toggle.addEventListener('click', () => {
        const isDark = body.classList.toggle('dark');
        localStorage.setItem('dark-mode', isDark ? 'on' : 'off');
        if (isDark) {
            toggle.classList.remove('fa-moon');
            toggle.classList.add('fa-sun');
        } else {
            toggle.classList.remove('fa-sun');
            toggle.classList.add('fa-moon');
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {
    typeWriter();
    setupStartScroll();
    setupDarkMode();
});


