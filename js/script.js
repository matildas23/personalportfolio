// Scrolling for anchor links with smooth transition (developed with chatGPT)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      // Calculate the scroll position, accounting for the menu bar height
      const menuBarHeight =
        document.querySelector("header.navbar").offsetHeight;
      const targetOffset = targetElement.offsetTop - menuBarHeight;

      window.scrollTo({
        behavior: "smooth",
        top: targetOffset,
      });
    }
  });
});

// Contact me button (developed with chatGPT)
function sendEmail() {
  var mailtoLink = "mailto:";
  window.location.href = mailtoLink;
}

// Slideshows
// Code reference: https://www.w3schools.com/howto/howto_js_slideshow.asp */
var slideIndex1 = 0;
var slideIndex2 = 0;
var slideIndex3 = 0;
var slideIndex4 = 0;
var slideIndex5 = 0;
var slideIndex6 = 0;

document.addEventListener("DOMContentLoaded", function () {
  showSlides(0, 1);
  showSlides(0, 2);
  showSlides(0, 3);
  showSlides(0, 4);
  showSlides(0, 5);
  showSlides(0, 6);
});

function plusSlides(n, slideshowNumber) {
  if (slideshowNumber === 1) {
    showSlides((slideIndex1 += n), 1);
  } else if (slideshowNumber === 2) {
    showSlides((slideIndex2 += n), 2);
  } else if (slideshowNumber === 3) {
    showSlides((slideIndex3 += n), 3);
  } else if (slideshowNumber === 4) {
    showSlides((slideIndex4 += n), 4);
  } else if (slideshowNumber === 5) {
    showSlides((slideIndex5 += n), 5);
  } else if (slideshowNumber === 6) {
    showSlides((slideIndex6 += n), 6);
  }
}

function showSlides(n, slideshowNumber) {
  var i;
  var slides;

  if (slideshowNumber === 1) {
    slides = document.querySelectorAll("#slideshow1 .quoteSlides");
    slideIndex1 = (n + slides.length) % slides.length;
  } else if (slideshowNumber === 2) {
    slides = document.querySelectorAll("#slideshow2 .slideshows");
    slideIndex2 = (n + slides.length) % slides.length;
  } else if (slideshowNumber === 3) {
    slides = document.querySelectorAll("#slideshow3 .slideshows");
    slideIndex3 = (n + slides.length) % slides.length;
  } else if (slideshowNumber === 4) {
    slides = document.querySelectorAll("#slideshow4 .slideshows");
    slideIndex4 = (n + slides.length) % slides.length;
  } else if (slideshowNumber === 5) {
    slides = document.querySelectorAll("#slideshow5 .slideshows");
    slideIndex5 = (n + slides.length) % slides.length;
  } else if (slideshowNumber === 6) {
    slides = document.querySelectorAll("#slideshow6 .slideshows");
    slideIndex6 = (n + slides.length) % slides.length;
  }

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  if (slideshowNumber === 1) {
    slides[slideIndex1].style.display = "block";
  } else if (slideshowNumber === 2) {
    slides[slideIndex2].style.display = "block";
  } else if (slideshowNumber === 3) {
    slides[slideIndex3].style.display = "block";
  } else if (slideshowNumber === 4) {
    slides[slideIndex4].style.display = "block";
  } else if (slideshowNumber === 5) {
    slides[slideIndex5].style.display = "block";
  } else if (slideshowNumber === 6) {
    slides[slideIndex6].style.display = "block";
  }
}
