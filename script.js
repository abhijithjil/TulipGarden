/*==========================================================
    TULIP GARDEN
    SCRIPT.JS
    PART 1
==========================================================*/

// ============================
// ELEMENTS
// ============================

const intro = document.getElementById("intro");
const garden = document.getElementById("garden");

const terminalText = document.getElementById("terminalText");
const cursor = document.getElementById("cursor");

const stars = document.getElementById("stars");
const fireflies = document.getElementById("fireflies");

const tulipContainer =
document.getElementById("tulipContainer");

const tulipTemplate =
document.getElementById("tulipTemplate");

const aryaReveal =
document.getElementById("aryaReveal");

const ending =
document.getElementById("ending");

// ============================
// TERMINAL
// ============================

const terminalLines = [

"Initializing...",
"✓",
"",
"Loading happiness...",
"✓",
"",
"Planting tulips...",
"✓",
"",
"Blooming...",
"✓",
"",
"Done.",
"For you ❤️"

];

let output = "";
let lineIndex = 0;
let charIndex = 0;

// ============================
// TYPEWRITER
// ============================

function typeLine(){

    if(lineIndex >= terminalLines.length){

        setTimeout(()=>{

            output += "\n\nLaunching garden...";

            terminalText.textContent = output;

            setTimeout(showGarden,1400);

        },800);

        return;

    }

    const line = terminalLines[lineIndex];

    function typeCharacter(){

        if(charIndex < line.length){

            output += line.charAt(charIndex);

            terminalText.textContent = output;

            charIndex++;

            setTimeout(typeCharacter,45);

        }

        else{

            output += "\n";

            terminalText.textContent = output;

            lineIndex++;

            charIndex = 0;

            setTimeout(typeLine,250);

        }

    }

    typeCharacter();

}

// ============================
// SHOW GARDEN
// ============================

function showGarden(){

    intro.classList.add("hide");

    garden.classList.add("show");

    createStars();

    createFireflies();

    createTulips();

    startFireflies();

}

// ============================
// STARS
// ============================

function createStars(){

    for(let i=0;i<180;i++){

        const star =
        document.createElement("div");

        star.className="star";

        if(Math.random()>0.8){

            star.classList.add("big");

        }

        star.style.left=
        Math.random()*100+"%";

        star.style.top=
        Math.random()*75+"%";

        star.style.animationDuration=
        (2+Math.random()*5)+"s";

        star.style.animationDelay=
        Math.random()*5+"s";

        stars.appendChild(star);

    }

}

// ============================
// FIREFLIES
// ============================

function createFireflies(){

    for(let i=0;i<18;i++){

        const fly =
        document.createElement("div");

        fly.className="firefly";

        fly.style.left=
        Math.random()*100+"%";

        fly.style.top=
        (20+Math.random()*60)+"%";

        fireflies.appendChild(fly);

    }

}

// ============================
// START
// ============================

window.onload=()=>{

    setTimeout(typeLine,800);

};
/*==========================================================
    TULIP GARDEN
    SCRIPT.JS
    PART 2
==========================================================*/

// ============================
// TULIPS
// ============================

const tulipPositions = [

    {x:12,y:5},
    {x:28,y:10},
    {x:45,y:3},
    {x:62,y:11},
    {x:80,y:7},

    {x:20,y:18},
    {x:38,y:22},
    {x:58,y:18},
    {x:74,y:23},
    {x:50,y:30}

];

const flowerColors=[
    "#ff5f97",
    "#ff3d6e",
    "#ffcc44"
];

// ============================
// CREATE TULIPS
// ============================

function createTulips(){

    tulipPositions.forEach((pos,index)=>{

        const tulip=
        tulipTemplate.content
        .firstElementChild
        .cloneNode(true);

        tulip.style.left=pos.x+"%";
        tulip.style.bottom=(8+pos.y)+"%";

        tulip.style.animationDelay=
        (index*0.4)+"s";

        tulip.style.transform=
        `scale(${0.8+Math.random()*0.35})`;

        const petals=
        tulip.querySelectorAll(".petal");

        const color=
        flowerColors[
            Math.floor(
                Math.random()*flowerColors.length
            )
        ];

        petals.forEach(p=>{

            p.style.background=color;

        });

        tulip.dataset.index=index;

        tulipContainer.appendChild(tulip);

    });

}

// ============================
// FIREFLY MOVEMENT
// ============================

function startFireflies(){

    const flies=
    document.querySelectorAll(".firefly");

    flies.forEach((fly,index)=>{

        animateFirefly(fly,index);

    });

}

function animateFirefly(fly,index){

    let x=Math.random()*window.innerWidth;

    let y=Math.random()*window.innerHeight*0.7;

    setInterval(()=>{

        x+=(Math.random()-0.5)*120;

        y+=(Math.random()-0.5)*80;

        x=Math.max(
            0,
            Math.min(window.innerWidth,x)
        );

        y=Math.max(
            0,
            Math.min(window.innerHeight*0.8,y)
        );

        fly.style.transition=
        "transform 4s ease-in-out";

        fly.style.transform=
        `translate(${x}px,${y}px)`;

    },2500+Math.random()*2500);

}

// ============================
// TULIP BLOOM
// ============================

window.addEventListener("load",()=>{

    setTimeout(()=>{

        const tulips=
        document.querySelectorAll(".tulip");

        tulips.forEach((t,index)=>{

            setTimeout(()=>{

                t.animate([

                    {
                        transform:"translateY(80px) scale(.2)",
                        opacity:0
                    },

                    {
                        transform:"translateY(0px) scale(1)",
                        opacity:1

                    }

                ],{

                    duration:1200,

                    fill:"forwards",

                    easing:"ease-out"

                });

            },index*350);

        });

    },6500);

});
/*==========================================================
    TULIP GARDEN
    SCRIPT.JS
    PART 3 (FINAL)
==========================================================*/

// ============================
// TULIP INTERACTION
// ============================

let endingShown = false;

document.addEventListener("click",function(e){

    const tulip = e.target.closest(".tulip");

    if(!tulip) return;

    tulip.classList.add("open");

    showArya(tulip);

    if(!endingShown){

        endingShown = true;

        setTimeout(showEnding,6000);

    }

    setTimeout(()=>{

        tulip.classList.remove("open");

    },3000);

});

// ============================
// ARYA REVEAL
// ============================

function showArya(tulip){

    const rect = tulip.getBoundingClientRect();

    aryaReveal.style.left =
        (rect.left + rect.width/2)+"px";

    aryaReveal.style.top =
        (rect.top - 40)+"px";

    aryaReveal.classList.add("show");

    setTimeout(()=>{

        aryaReveal.classList.remove("show");

    },3000);

}

// ============================
// ENDING
// ============================

function showEnding(){

    ending.classList.add("show");

}

// ============================
// AUTO ENDING
// ============================

setTimeout(()=>{

    if(!endingShown){

        endingShown = true;

        showEnding();

    }

},25000);

// ============================
// SHOOTING STARS
// ============================

setInterval(createShootingStar,7000);

function createShootingStar(){

    const star = document.createElement("div");

    star.style.position = "absolute";

    star.style.width = "3px";

    star.style.height = "3px";

    star.style.background = "white";

    star.style.borderRadius = "50%";

    star.style.boxShadow =
        "0 0 15px white";

    star.style.left =
        (Math.random()*80)+"%";

    star.style.top =
        (Math.random()*30)+"%";

    star.style.zIndex = "2";

    garden.appendChild(star);

    star.animate([

        {

            transform:
            "translate(0,0)",

            opacity:1

        },

        {

            transform:
            "translate(350px,180px)",

            opacity:0

        }

    ],{

        duration:1500,

        easing:"ease-out"

    });

    setTimeout(()=>{

        star.remove();

    },1600);

}

// ============================
// EXTRA STARS
// ============================

for(let i=0;i<60;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=
        Math.random()*100+"%";

    star.style.top=
        Math.random()*80+"%";

    star.style.animationDuration=
        (2+Math.random()*6)+"s";

    stars.appendChild(star);

}

// ============================
// GARDEN READY
// ============================

console.log(

    "🌷 Tulip Garden Loaded Successfully ❤️"

);