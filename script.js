
    // Nav sticky
    window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
    revealElements();
});

    // Hamburger
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});
    function closeMobile() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
}

    // Slide dots sync
    const dots = document.querySelectorAll('.slide-dot');
    // Override changeSlide from script.js to also update dots
    const originalSlides = document.querySelectorAll('.slide');
    let dotIndex = 0;
    function updateDots(i) {
    dots.forEach(d => d.classList.remove('active'));
    if (dots[i]) dots[i].classList.add('active');
}
    dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        originalSlides[dotIndex].classList.remove('active');
        dotIndex = i;
        originalSlides[dotIndex].classList.add('active');
        updateDots(dotIndex);
    });
});
    // Patch setInterval — watch index changes
    const origChangeSlide = window.changeSlide;
    setInterval(() => {
    dotIndex = (dotIndex + 1) % originalSlides.length;
    updateDots(dotIndex);
}, 4000);

    // Scroll reveal
    function revealElements() {
    document.querySelectorAll('.reveal:not(.in)').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 80) {
            el.classList.add('in');
        }
    });
}
    const buttons = document.querySelectorAll(".menu-buttons button")
    const items = document.querySelectorAll(".item")

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"))
            btn.classList.add("active")

            let filter = btn.dataset.filter

            items.forEach(item => {
                if (filter == "all" || item.classList.contains(filter)) {
                    item.style.display = "flex"
                } else {
                    item.style.display = "none"
                }
            })
        })
    })
    revealElements();
