window.addEventListener("scroll", function() {
    const navbar = document.querySelector(".navbar")
    
    
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
            navbar.classList.add("scrolled");
        } else {
             navbar.style.backgroundColor = "transparent";
             navbar.classList.remove("scrolled");
        }
});

const menuBtn = document.querySelector(".menu-btn");
const links = document.querySelector(".menu");
menuBtn.addEventListener("click", function() {
    links.classList.toggle("active");
}
);


