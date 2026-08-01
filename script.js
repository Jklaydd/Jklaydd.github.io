/*=========================================
        JOHN CLYDE TEG-AN PORTFOLIO
        JAVASCRIPT FILE
==========================================*/


//==========================================
// PAGE LOADER
//==========================================

window.addEventListener("load",()=>{

    const loader=document.getElementById("loader");

    if(loader){

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.style.display="none";

        },800);

    }

});


//==========================================
// TYPING EFFECT
//==========================================


const typingText=document.querySelector(".typing");


if(typingText){

const words=[

"BS Criminology Student",

"Future Law Enforcement Professional",

"Gaming Enthusiast"

];


let wordIndex=0;

let charIndex=0;

let deleting=false;



function typeEffect(){


let currentWord=words[wordIndex];


if(!deleting){

typingText.textContent=
currentWord.substring(0,charIndex++);


if(charIndex>currentWord.length){

deleting=true;

setTimeout(typeEffect,1200);

return;

}


}

else{


typingText.textContent=
currentWord.substring(0,charIndex--);


if(charIndex<0){

deleting=false;

wordIndex++;

if(wordIndex>=words.length){

wordIndex=0;

}

}

}


setTimeout(typeEffect,deleting ? 50 : 120);


}


typeEffect();


}



//==========================================
// DARK MODE BUTTON
//==========================================


const themeButton=document.querySelector(".theme-btn");


if(themeButton){


themeButton.addEventListener("click",()=>{


document.body.classList.toggle("dark-mode");


const icon=themeButton.querySelector("i");


if(document.body.classList.contains("dark-mode")){


icon.classList.remove("fa-moon");

icon.classList.add("fa-sun");


}

else{


icon.classList.remove("fa-sun");

icon.classList.add("fa-moon");


}


});


}



//==========================================
// BACK TO TOP BUTTON
//==========================================


const topButton=document.getElementById("topBtn");


window.addEventListener("scroll",()=>{


if(topButton){


if(window.scrollY>400){

topButton.style.display="flex";

}

else{

topButton.style.display="none";

}


}


});



if(topButton){


topButton.addEventListener("click",()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});


}



//==========================================
// SCROLL REVEAL ANIMATION
//==========================================


const revealElements=document.querySelectorAll(
".card, .goal, .achievement-card, .hobby-card, .contact-card"
);



function revealOnScroll(){


revealElements.forEach(element=>{


let position=
element.getBoundingClientRect().top;


let screenHeight=
window.innerHeight;


if(position < screenHeight-100){


element.style.opacity="1";

element.style.transform=
"translateY(0)";


}


});


}



revealElements.forEach(element=>{


element.style.opacity="0";

element.style.transform=
"translateY(50px)";

element.style.transition=
"1s";


});



window.addEventListener(
"scroll",
revealOnScroll
);


revealOnScroll();



//==========================================
// MOUSE GLOW EFFECT
//==========================================


const glow=document.createElement("div");


glow.style.position="fixed";

glow.style.width="200px";

glow.style.height="200px";

glow.style.borderRadius="50%";

glow.style.pointerEvents="none";

glow.style.background=
"radial-gradient(circle,rgba(0,229,255,.25),transparent 70%)";

glow.style.transform=
"translate(-50%,-50%)";

glow.style.zIndex="-1";


document.body.appendChild(glow);



document.addEventListener(
"mousemove",
(e)=>{


glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";


});



//==========================================
// CONTACT FORM MESSAGE
//==========================================


const form=document.querySelector(".contact-form");


if(form){


form.addEventListener("submit",(e)=>{


e.preventDefault();


alert(
"Thank you for your message! Clyde will get back to you soon."
);


form.reset();


});


}



//==========================================
// ACTIVE NAVIGATION
//==========================================


const links=document.querySelectorAll("nav a");


links.forEach(link=>{


link.addEventListener("click",()=>{


links.forEach(item=>{

item.classList.remove("active");

});


link.classList.add("active");


});


});



//==========================================
// BUTTON RIPPLE EFFECT
//==========================================


const buttons=document.querySelectorAll(
".btn, .btn2, button"
);


buttons.forEach(button=>{


button.addEventListener(
"click",
function(e){


let ripple=document.createElement("span");


ripple.style.position="absolute";

ripple.style.width="20px";

ripple.style.height="20px";

ripple.style.background="white";

ripple.style.borderRadius="50%";

ripple.style.opacity=".5";


let rect=
this.getBoundingClientRect();


ripple.style.left=
e.clientX-rect.left+"px";


ripple.style.top=
e.clientY-rect.top+"px";


this.appendChild(ripple);


setTimeout(()=>{


ripple.remove();


},600);



});


});


//==========================================
// CONSOLE MESSAGE
//==========================================


console.log(
"Welcome to John Clyde Teg-an's Portfolio Website 🚀"
);