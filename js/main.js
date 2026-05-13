async function loadSection(id, file) {
  const response = await fetch(file);
  const data = await response.text();
  document.getElementById(id).innerHTML = data;
}

loadSection("header", "sections/header.html");
loadSection("hero", "sections/hero.html");
loadSection("about", "sections/about.html");
loadSection("services", "sections/services.html");
loadSection("works", "sections/works.html");
loadSection("testimonials", "sections/testimonials.html");
loadSection("footer", "sections/footer.html");

const testimonials = [

{
  image:"assets/testimonials/client1.jpg",

  text:"ಬೀ ಕಾನ್ಸೆಪ್ಟ, ನಮ್ಮ ಕಲ್ಪನೆಗೆ ರೂಪ ಕೊಡು ವ ವಿಶೇಷ ತಂಡ. ನಮ್ಮ ಅವಶ್ಯಕತೆ, ಸೃಜನಶೀಲತೆಗೆ ಅನುಗುಣವಾಗಿ ಉತ್ತಮ ಸೇವೆಯನ್ನು ನೀಡುತ್ತಿದ್ದಾರೆ. ಅವರ ಕ್ರಿಯಾಶೀಲತೆ, ಬದ್ಧತೆಯ ಗುಣಗಳು ನನಗೆ ತುಂಬಾ ಇಷ್ಟವಾಗಿವೆ. ಈ ತಂಡದ ಜೊತೆ ನಮ್ಮ ಸಂಸ್ಥೆಯು ಸದಾ ಕೆಲಸ ಮಾಡಲಿದೆ。"
},

{
  image:"assets/testimonials/client2.jpg",

  text:"Thanks for the impressive Sterkros logo design! It perfectly captures our brand essence with elegance and simplicity. The choice of colors is brilliant, and the scalability and versatility are outstanding. Thanks for your hard work and creating a logo that stands out and resonates with our brand. Looking forward to more collaborations in the future!"
},

{
  image:"assets/testimonials/client3.jpg",

  text:"(Rain Water Harvesting System) Well-known trustworthy Advertising agency, More Reliable &amp; Well Service Provider, I Suggest Bee concept For website creation and logo Designs."
}

];

let currentTestimonial = 0;

function updateTestimonial(){

  const image =
  document.getElementById("testimonialMainImage");

  const text =
  document.getElementById("testimonialText");

  const tabs =
  document.querySelectorAll(".testimonial-tab");

  image.src =
  testimonials[currentTestimonial].image;

  text.innerText =
  testimonials[currentTestimonial].text;

  tabs.forEach(tab=>{
    tab.classList.remove("active");
  });

  tabs[currentTestimonial]
  .classList.add("active");

}

/* TAB CLICK */

function showTestimonial(index){

  currentTestimonial = index;

  updateTestimonial();

}

/* NEXT */

function nextTestimonial(){

  currentTestimonial++;

  if(currentTestimonial >= testimonials.length){

    currentTestimonial = 0;

  }

  updateTestimonial();

}

/* PREVIOUS */

function prevTestimonial(){

  currentTestimonial--;

  if(currentTestimonial < 0){

    currentTestimonial =
    testimonials.length - 1;

  }

  updateTestimonial();

}

/* INITIAL */

setTimeout(()=>{

  updateTestimonial();

},500);

function scrollToTop(){

  window.scrollTo({

    top:0,
    behavior:"smooth"

  });

}

window.addEventListener("load", () => {

  if (window.location.hash) {

    const section = document.querySelector(window.location.hash);

    if (section) {

      setTimeout(() => {

        section.scrollIntoView({
          behavior: "smooth"
        });

      }, 300);

    }

  }

});