// This file contains the JavaScript code for the apology webpage. 
// It handles animations and interactive elements.

document.addEventListener("DOMContentLoaded", function() {
    const apologyMessage = document.getElementById("apology-message");
    const heartAnimation = document.getElementById("heart-animation");

    // Function to fade in the apology message
    function fadeIn(element) {
        element.style.opacity = 0;
        let last = +new Date();
        const tick = function() {
            element.style.opacity = +element.style.opacity + (new Date() - last) / 400;
            last = +new Date();

            if (+element.style.opacity < 1) {
                requestAnimationFrame(tick);
            }
        };
        requestAnimationFrame(tick);
    }

    // Function to animate heart
    function animateHeart() {
        heartAnimation.classList.add("animate");
        setTimeout(() => {
            heartAnimation.classList.remove("animate");
        }, 2000);
    }

    // Trigger animations on page load
    fadeIn(apologyMessage);
    animateHeart();
});