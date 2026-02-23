

let menu = document.querySelector("#menu-icon");
 let nav_links = document.querySelector(".nav_links");


 menu.onclick = () => {
     menu.classList.toggle("bx-x");
    nav_links.classList.toggle("active");
 }


 window.onscroll = () => {
        menu.classList.remove("bx-x");
    nav_links.classList.remove("active");
 }



const scrollRevealOption = {
    origin: "bottom",
    distance: "50px",
    duration: 1000,
};

ScrollReveal().reveal(".hero_container h1", {
    ...scrollRevealOption,
});

ScrollReveal().reveal(".hero_section img, hero_btn", {
    ...scrollRevealOption,
    delay:400
});


ScrollReveal().reveal(".skills", {
    ...scrollRevealOption,
    delay:1000
    
});


ScrollReveal().reveal(".grid", {
    duration: 1000,
    interval: 500,
});

ScrollReveal().reveal(".system", {
    ...scrollRevealOption,
    origin: "right"
    
    
});

ScrollReveal().reveal(".career", {
    ...scrollRevealOption,
    origin: "left"
    
    
});


ScrollReveal().reveal(".sub", {
    ...scrollRevealOption,
    delay: 500
});

ScrollReveal().reveal(".learnora", {
    ...scrollRevealOption,
    
});



ScrollReveal().reveal(".cta", {
    ...scrollRevealOption,
    delay: 100
});


ScrollReveal().reveal(".footer", {
    ...scrollRevealOption,
    delay: 500,
});