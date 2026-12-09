const divMenu = document.querySelector('.menu__click');
const navBar = document.querySelector('.navigation');
divMenu.addEventListener('click', () => {
    divMenu.classList.toggle('active__cart__menu')
    navBar.classList.toggle('active__nav__menu')
})

document.addEventListener('DOMContentLoaded', () => {
    const sectionThree = document.querySelector('.section__three');
    const reviewsBlocks = sectionThree.querySelectorAll('.reviews__block')
    const scrollAnimations = () => {
        const sectionThreeH = sectionThree.offsetTop;
        const wnidowCenter = (window.innerHeight * 1.1) + window.scrollY;
        reviewsBlocks.forEach((element, index) => {
            if (element.classList.contains('animation-class')) return;
            let elementOffset = (element.offsetHeight / 2) + element.offsetTop;
        if (wnidowCenter >= elementOffset) {
            element.style.transitionDelay = `${index * 150}ms`;
            element.classList.add('animation-class')
        } 
        // else {
        //     element.style.transitionDelay = '0ms';
        //     element.classList.remove('animation-class')
        // } 
        });
    }
    window.addEventListener('scroll', () => {
        scrollAnimations()
    }); 
})

document.addEventListener('DOMContentLoaded', () => {
    const sectionTwo = document.querySelector('.section__two');
    const textCasesBlock = sectionTwo.querySelectorAll('.text__cases')
    const scrollAnimations = () => {
        const sectionTwoH = sectionTwo.offsetTop;
        const wnidowCenter = (window.innerHeight * 1.1) + window.scrollY;
        textCasesBlock.forEach((element, index) => {
            if (element.classList.contains('animation-class')) return;
            let elementOffset = (element.offsetHeight / 2) + element.offsetTop;
        if (wnidowCenter >= elementOffset) {
            element.style.transitionDelay = `${index * 150}ms`;
            element.classList.add('animation-class')
        } 
        // else {
        //     element.style.transitionDelay = '0ms';
        //     element.classList.remove('animation-class')
        // } 
        });
    }
    window.addEventListener('scroll', () => {
        scrollAnimations()
    }); 
})

document.addEventListener('DOMContentLoaded', () => {
    const sectionFour = document.querySelector('.section__four');
    const serviceCartBlocks = sectionFour.querySelectorAll('.services__cart')
    const scrollAnimations = () => {
        const sectionFourH = sectionFour.offsetTop;
        const wnidowCenter = (window.innerHeight * 1.1) + window.scrollY;
        serviceCartBlocks.forEach((element, index) => {
            if (element.classList.contains('animation-class')) return;
            let elementOffset = (element.offsetHeight / 2) + element.offsetTop;
        if (wnidowCenter >= elementOffset) {
            element.style.transitionDelay = `${index * 150}ms`;
            element.classList.add('animation-class')
        } 
        // else {
        //     element.style.transitionDelay = '0ms';
        //     element.classList.remove('animation-class')
        // } 
        });
    }
    window.addEventListener('scroll', () => {
        scrollAnimations()
    }); 
})

document.addEventListener('DOMContentLoaded', () => {
    const sectionFive = document.querySelector('.section__five');
    const contactButtonBlocks = sectionFive.querySelectorAll('.contact__block')
    const scrollAnimations = () => {
        const sectionFiveH = sectionFive.offsetTop;
        const wnidowCenter = (window.innerHeight * 1.1) + window.scrollY;
        contactButtonBlocks.forEach((element, index) => {
            if (element.classList.contains('animation-class')) return;
            let elementOffset = (element.offsetHeight / 2) + element.offsetTop;
        if (wnidowCenter >= elementOffset) {
            element.style.transitionDelay = `${index * 150}ms`;
            element.classList.add('animation-class')
        } 
        // else {
        //     element.style.transitionDelay = '0ms';
        //     element.classList.remove('animation-class')
        // } 
        });
    }
    window.addEventListener('scroll', () => {
        scrollAnimations()
    }); 
})