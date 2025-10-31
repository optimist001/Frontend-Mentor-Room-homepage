const hambuger = document.querySelector('.nav-bar img');
const close = document.querySelector('.menu-colapse img');
const navMenu = document.querySelector('.nav .menu');
const previousBtn = document.querySelector('.previous');
const nextBtn = document.querySelector('.next');
const images = document.querySelectorAll('.hero img');
const slides = document.querySelectorAll('.slides .slide');

hambuger.addEventListener('click', () =>{
    navMenu.classList.toggle('active');
})

close.addEventListener('click', () =>{
    navMenu.classList.toggle('active');
})

let index = 0;
// previous button click event
previousBtn.addEventListener('click', () =>{
    index--;
    if(index < 0){
        index = images.length - 1;
    }
    changeHeroImage();
    updateSlides()
})
// next button click event
nextBtn.addEventListener('click', () =>{
        index++;
    if(index >= images.length){
        index = 0;
    }
    changeHeroImage();
    updateSlides()
})

// function to change hero image
function changeHeroImage(){
    images.forEach((image) =>{
        image.classList.remove('active');
    })
    images[index].classList.add('active');
}

// function to change main contents slides
function updateSlides(){
    slides.forEach((slide) => {
        slide.classList.remove('active');
    })
    slides[index].classList.add('active');
}