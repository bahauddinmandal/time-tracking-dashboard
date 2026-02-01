# Frontend Mentor - Time tracking dashboard solution

This is a solution to the [Time tracking dashboard challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Switch between viewing Daily, Weekly, and Monthly stats

### Screenshot

![](public/screenshoot.jpg)

### Links

- Solution URL: [GitHub](https://github.com/bahauddinmandal/time-tracking-dashboard)
- Live Site URL: [Netlify](https://bahauddinmandal-fm10.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- Flexbox
- CSS Grid
- Mobile-first workflow
- Modular javascript 
- [SASS](https://sass-lang.com) - For writing cleaner, nested CSS styles 
- [Vite](https://vite.dev) - For fast local development and bundling 


### What I learned

In this project, I gained a deeper understanding of **Event Bubbling** and how to utilize it for **Event Delegation**.

Instead of attaching separate event listeners to every single navigation button (Daily, Weekly, Monthly), I attached a single listener to the parent container (`#activity-nav`). This improves performance and keeps the code DRY (Don't Repeat Yourself).

Here is the implementation:
```js
 activityNav.addEventListener("click", (e) => {
  const clickBtn = e.target.closest("button");
  
  if (!clickBtn || clickBtn.classList.contains("active")) {
    return;
  }
  
  document
    .querySelectorAll(".card-profile__nav .active")
    .forEach((elm) => elm.classList.remove("active"));

  clickBtn.classList.add("active");

  const timeframes = clickBtn.dataset.timeframe;
  updateActivity(timeframes);
});

```
Key concepts mastered:
- **Event Delegation:** Handling events at a higher level in the DOM than the element on which the event originated.
- **DOM Traversal:** Using `.closest()` to find specific ancestors.
- **Data Attributes:** Accessing dataset.timeframe to dynamically update content without hardcoding values.

### Continued development

While I'm comfortable with the current solution, there are a few areas I'd like to refine in future projects:
 1. **Animation and Transitions:**
Right now, the numbers update instantly when switching timeframes. I would like to learn how to animate the numbers (counting up/down) or add a fade effect to the cards to make the UI feel more polished and dynamic.
2. **Object-Oriented Programming (OOP):**
The current JavaScript is functional but lives mostly in the global scope. For my next project, I plan to structure my code using Classes (e.g., class Dashboard { ... }) to better encapsulate the logic and state, making the codebase more scalable.

### Useful resources

- [MDN Web Docs - Element.closest()](https://developer.mozilla.org/en-US/docs/Web/API/Element/closest?hl=en-IN)  - This was essential for my event delegation logic. It helped me understand how to traverse up the DOM tree to select the button element reliably, even when the user clicks on an icon inside it.
- [Sass Documentation](https://sass-lang.com/guide) - I utilized SCSS to write cleaner CSS. The nesting feature was particularly useful for managing media queries within the same selector, and variables made handling the color theme much easier.

## Author
- email - [bahauddin.one@gmail.com](mailto:bahauddin.one@gmail.com)
- Frontend Mentor - [@bahauddinmandal](https://www.frontendmentor.io/profile/bahauddinmandal)
- twitter - [@bahauddinmandal](https://x.com/bahauddinmandal)


## Acknowledgments
A big thank you to [Frontend Mentor](https://www.frontendmentor.io) for providing this challenge. It was a great opportunity to practice my CSS Grid and JavaScript skills on a realistic project. 
