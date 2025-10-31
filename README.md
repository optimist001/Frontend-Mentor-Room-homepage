## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

# Frontend Mentor - Room homepage

![Design preview for the Room homepage coding challenge](./design/desktop-preview.jpg)

## Welcome! 👋

Thanks for checking out this front-end coding challenge.

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Navigate the slider using either their mouse/trackpad or keyboard
- See beautiful animation when navigating the slider

### Screenshot

![](./design/active-states.jpg)
![](./design/desktop-design-slide-1.jpg)
![](./design/desktop-design-slide-2.jpg)
![](./design/desktop-design-slide-3.jpg)
![](./design/mobile-design-slide-1.jpg)
![](./design/mobile-design-slide-2.jpg)
![](./design/mobile-design-slide-3.jpg)

### Links

- Solution URL:(https://github.com/optimist001/Frontend-Mentor-Room-homepage)
- Live Site URL: (https://frontend-mentor-room-homepage-optimis.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- desktop-first workflow
- javascript

### What I learned

After designing the previous and nect buttons, whenever I clicked the next button on the last slide, the box goes blank so while troubleshooting, I reaslized that the index goes beyond the lenght of the slides so no slide to show. When I see that I decided to use conditional statement to check when the index is greater than the sliders lenght to return back to initial state.

```js
nextBtn.addEventListener("click", () => {
  index++;
  if (index >= images.length) {
    index = 0;
  }
  changeHeroImage();
  updateSlides();
});
```

### Continued development

I want the user to be able to Navigate the slider using their keyboard too.

## Author

- Linkedin - [optimist](https://www.linkedin.com/in/tiamiyu-ibraheem/)
- Frontend Mentor - [@optimist001](https://www.frontendmentor.io/profile/optimist001)
- Twitter - [@OlakitanIbrahe2](https://x.com/OlakitanIbrahe2)
