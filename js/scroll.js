window.addEventListener("scroll", () => {

  const header = document.querySelector(".header");
  const navLinks = document.querySelectorAll(".nav a");

  const logo = document.getElementById("site-logo");

  const aboutSection = document.querySelector(".about-section");

  const aboutTop = aboutSection.offsetTop;

  if(window.scrollY >= aboutTop - 100){

    header.classList.add("dark-header");

    navLinks.forEach(link => {
      link.classList.add("white-nav");
    });

    /* CHANGE LOGO */
    logo.src = "assets/images/icons/logo-white.png";

  }

  else{

    header.classList.remove("dark-header");

    navLinks.forEach(link => {
      link.classList.remove("white-nav");
    });

    /* ORIGINAL LOGO */
    logo.src = "assets/images/icons/logo.png";

  }

});