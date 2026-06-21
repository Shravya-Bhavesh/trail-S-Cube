/* =====================================================
AOS INITIALIZATION
===================================================== */

AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

/* =====================================================
LOADER
===================================================== */

window.addEventListener("load", () => {

    const loader =
    document.getElementById("loader");

    if(loader){

        loader.classList.add("hide");

    }

});

/* =====================================================
STICKY NAVBAR
===================================================== */

const navbar =
document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {

    if(!navbar) return;

    if(window.scrollY > 50){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});

/* =====================================================
ACTIVE MENU
===================================================== */

const sections =
document.querySelectorAll("section[id]");

const navLinks =
document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.offsetHeight;

        if(
            pageYOffset >= sectionTop &&
            pageYOffset <
            sectionTop + sectionHeight
        ){

            current =
            section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        const href =
        link.getAttribute("href");

        if(
            href &&
            href.includes(current)
        ){

            link.classList.add("active");

        }

    });

});

/* =====================================================
SMOOTH SCROLL
===================================================== */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(e){

            const target =
            document.querySelector(
                this.getAttribute("href")
            );

            if(target){

                e.preventDefault();

                window.scrollTo({

                    top:
                    target.offsetTop - 90,

                    behavior:
                    "smooth"

                });

            }

        }
    );

});

/* =====================================================
MOBILE MENU CLOSE
===================================================== */

const navItems =
document.querySelectorAll(
".navbar-collapse .nav-link"
);

const navbarCollapse =
document.querySelector(
".navbar-collapse"
);

navItems.forEach(item => {

    item.addEventListener("click", () => {

        if(
            navbarCollapse &&
            navbarCollapse.classList.contains(
                "show"
            )
        ){

            new bootstrap.Collapse(
                navbarCollapse
            ).hide();

        }

    });

});

/* =====================================================
REQUIREMENT ASSISTANT
===================================================== */

const sendRequirementBtn =
document.getElementById(
"sendRequirement"
);

if(sendRequirementBtn){

sendRequirementBtn.addEventListener(
"click",
function(){

const product =
document.getElementById("product")?.value || "";

const material =
document.getElementById("material")?.value || "";

const quantity =
document.getElementById("quantity")?.value || "";

const organization =
document.getElementById("organization")?.value || "";

const mobile =
document.getElementById("mobile")?.value || "";

if(

product === "" ||
product === "Select Product" ||
organization.trim() === "" ||
mobile.trim() === ""

){

alert(
"Please complete Product, Organization and Mobile Number."
);

return;

}

const message =
`Hello S-Cube Solutions,

Organization: ${organization}

Mobile: ${mobile}

Product: ${product}

Material: ${material}

Quantity: ${quantity}

Please share quotation details.`;

window.open(
`https://wa.me/918919613535?text=${encodeURIComponent(message)}`,
"_blank"
);

});
}

/* =====================================================
CONTACT FORM TO WHATSAPP
===================================================== */

const contactButton =
document.querySelector(
".contact-form-box button"
);

if(contactButton){

contactButton.addEventListener(
"click",
() => {

const name =
document.querySelector(
'.contact-form-box input[type="text"]'
)?.value || "";

const phone =
document.querySelector(
'.contact-form-box input[type="tel"]'
)?.value || "";

const email =
document.querySelector(
'.contact-form-box input[type="email"]'
)?.value || "";

const requirement =
document.querySelector(
".contact-form-box textarea"
)?.value || "";

const msg =
`Hello S-Cube Solutions,

Name: ${name}

Mobile: ${phone}

Email: ${email}

Requirement:

${requirement}`;

window.open(
`https://wa.me/918919613535?text=${encodeURIComponent(msg)}`,
"_blank"
);

});
}

/* =====================================================
COUNTERS
===================================================== */

const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

const counter =
entry.target;

const target =
+counter.getAttribute("data-count");

let count = 0;

const increment =
target / 100;

const updateCounter = () => {

if(count < target){

count += increment;

counter.innerText =
Math.ceil(count);

requestAnimationFrame(
updateCounter
);

}else{

counter.innerText =
target + "+";

}

};

updateCounter();

counterObserver.unobserve(counter);

}

});

});

counters.forEach(counter => {

counterObserver.observe(counter);

});

/* =====================================================
BACK TO TOP
===================================================== */

const backToTop =
document.getElementById(
"backToTop"
);

if(backToTop){

window.addEventListener(
"scroll",
() => {

if(window.scrollY > 400){

backToTop.classList.add("show");

}else{

backToTop.classList.remove("show");

}

}
);

backToTop.addEventListener(
"click",
e => {

e.preventDefault();

window.scrollTo({

top:0,
behavior:"smooth"

});

}
);

}

/* =====================================================
REVEAL EFFECT
===================================================== */

const reveals =
document.querySelectorAll(
".reveal"
);

function revealElements(){

const windowHeight =
window.innerHeight;

reveals.forEach(element => {

const elementTop =
element.getBoundingClientRect().top;

const revealPoint = 120;

if(
elementTop <
windowHeight - revealPoint
){

element.classList.add("active");

}

});

}

window.addEventListener(
"scroll",
revealElements
);

revealElements();

/* =====================================================
CARD TILT EFFECT
===================================================== */

const tiltCards =
document.querySelectorAll(
".product-card,.team-card,.impact-card,.security-card,.benefit-card"
);

tiltCards.forEach(card => {

card.addEventListener(
"mousemove",
e => {

const rect =
card.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

const rotateY =
((x / rect.width)-0.5)*12;

const rotateX =
((y / rect.height)-0.5)*-12;

card.style.transform =
`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-8px)`;

}
);

card.addEventListener(
"mouseleave",
() => {

card.style.transform =
"translateY(0px)";

}
);

});

/* =====================================================
HOVER GLOW
===================================================== */

const glowCards =
document.querySelectorAll(
".product-card,.team-card,.impact-card"
);

glowCards.forEach(card => {

card.addEventListener(
"mousemove",
e => {

const rect =
card.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

card.style.background =
`radial-gradient(circle at ${x}px ${y}px,
rgba(37,99,235,.08),
rgba(255,255,255,1) 50%)`;

}
);

card.addEventListener(
"mouseleave",
() => {

card.style.background =
"#fff";

}
);

});

/* =====================================================
TYPED HERO TEXT
===================================================== */

const typedText =
document.getElementById(
"typedText"
);

if(typedText){

const words = [

"ID Cards",
"Institution Printing",
"Data Management",
"HR Support",
"School Solutions"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function type(){

const current =
words[wordIndex];

if(!deleting){

typedText.textContent =
current.substring(
0,
charIndex++
);

if(charIndex >
current.length){

deleting = true;

setTimeout(type,1200);

return;

}

}else{

typedText.textContent =
current.substring(
0,
charIndex--
);

if(charIndex < 0){

deleting = false;

wordIndex =
(wordIndex+1) %
words.length;

}

}

setTimeout(type,
deleting ? 60 : 100);

}

type();

}

/* =====================================================
PARTICLES JS
===================================================== */

if(
document.getElementById(
"particles-js"
)
){

particlesJS("particles-js",{

particles:{
number:{
value:60
},
color:{
value:"#2563eb"
},
shape:{
type:"circle"
},
opacity:{
value:0.3
},
size:{
value:4
},
move:{
enable:true,
speed:2
}
},

interactivity:{
events:{
onhover:{
enable:true,
mode:"repulse"
}
}
}

});

}

/* =====================================================
FLOATING SECURITY BADGE
===================================================== */

const securityBadge =
document.querySelector(
".security-floating"
);

if(securityBadge){

window.addEventListener(
"scroll",
() => {

const scrolled =
window.scrollY;

securityBadge.style.transform =
`translateY(${Math.sin(scrolled*0.01)*5}px)`;

}
);

}

/* =====================================================
CUSTOM CURSOR GLOW
===================================================== */

const cursor =
document.createElement("div");

cursor.classList.add(
"cursor-glow"
);

document.body.appendChild(
cursor
);

document.addEventListener(
"mousemove",
e => {

cursor.style.left =
e.clientX + "px";

cursor.style.top =
e.clientY + "px";

}
);

/* =====================================================
END
===================================================== */