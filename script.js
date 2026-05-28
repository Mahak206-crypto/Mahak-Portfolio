const text = [
    "Web Developer",
    "Frontend Developer",
    "PHP Developer",
    "Freelancer"
];

let speed = 100;

const textElements = document.querySelector(".typing");

let textIndex = 0;
let charcterIndex = 0;

function typeWriter(){

    if(charcterIndex < text[textIndex].length){

        textElements.innerHTML += text[textIndex].charAt(charcterIndex);

        charcterIndex++;

        setTimeout(typeWriter, speed);

    }
    else{

        setTimeout(eraseText, 1000);

    }

}

function eraseText(){

    if(textElements.innerHTML.length > 0){

        textElements.innerHTML =
        textElements.innerHTML.slice(0,-1);

        setTimeout(eraseText, 50);

    }
    else{

        textIndex++;

        if(textIndex >= text.length){
            textIndex = 0;
        }

        charcterIndex = 0;

        setTimeout(typeWriter, 500);

    }

}

window.onload = typeWriter;
AOS.init({
    duration: 1000,
    once: true
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.onscroll = () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop - 200){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

};