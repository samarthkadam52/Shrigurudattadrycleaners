
const gallery = document.getElementById("galleryTrack");

const nextButton = document.getElementById("nextBtn");
const previousButton = document.getElementById("prevBtn");

const dots = document.querySelectorAll(".dot");

let currentIndex = 0;

const totalImages = document.querySelectorAll(".gallery-card").length;

function showImage(index) {

    currentIndex = (index + totalImages) % totalImages;

    gallery.style.transform =
        `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });

}

nextButton.addEventListener("click", () => {
    showImage(currentIndex + 1);
});

previousButton.addEventListener("click", () => {
    showImage(currentIndex - 1);
});

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
        showImage(index);
    });

});
