function enterPage(){

  const music = document.getElementById("bgMusic");
  const entry = document.getElementById("entryScreen");
  const content = document.getElementById("mainContent");
  const canvas = document.getElementById("goldParticles");

  canvas.style.display = "block";
  startParticles();

  music.volume = 0;
  music.play();

  let fade = setInterval(()=>{
    if(music.volume < 0.6){
      music.volume += 0.05;
    } else {
      clearInterval(fade);
    }
  },200);

  entry.style.opacity = "0";
  entry.style.transition = "opacity 1s ease";

  setTimeout(()=>{
    entry.style.display = "none";
    content.style.display = "block";

    burstPetals();

    startSlider("squareSlider",3750);
    startSlider("circleSlider",3750);

  },1000);
}

function celebrate() {
  document.getElementById("popup").style.display = "flex";
  burstPetals();
}

function closePopup() {
  const popup = document.getElementById("popup");
  popup.classList.add("hide");

  setTimeout(() => {
    popup.style.display = "none";
    popup.classList.remove("hide");
  }, 300);
}

function toggleMusic(){
  const music = document.getElementById("bgMusic");
  const btn = document.getElementById("musicBtn");

  if(music.muted){
    music.muted = false;
    btn.innerHTML = "🔊";
  } else {
    music.muted = true;
    btn.innerHTML = "🔇";
  }
}


/* GOLD PARTICLE EFFECT */

function startParticles(){

  const canvas = document.getElementById("goldParticles");
  const ctx = canvas.getContext("2d");

  const container = document.querySelector(".phone-container");

  canvas.width = container.clientWidth;
  canvas.height = container.clientHeight;

  window.addEventListener("resize", ()=>{
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
  });

  let particles = [];

 const particleCount = window.innerWidth < 500 ? 18 : 45;
  for(let i=0;i<particleCount;i++){
    particles.push({
      x:Math.random()*canvas.width,
      y:Math.random()*canvas.height,
      size:Math.random()*3+1,
      speedY:Math.random()*1+0.5,
      opacity:Math.random()
    });
  }

  let lastTime = 0;

  function animate(time){

    if(time - lastTime < 30){
      requestAnimationFrame(animate);
      return;
    }

    lastTime = time;

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
      ctx.fillStyle=`rgba(212,175,55,${p.opacity})`;
      ctx.fill();

      p.y -= p.speedY;

      if(p.y < 0){
        p.y = canvas.height;
        p.x = Math.random()*canvas.width;
      }
    });

    requestAnimationFrame(animate);
  }

  animate();
}

window.addEventListener("load", () => {

const petalCanvas = document.getElementById("petals");
const petalCtx = petalCanvas.getContext("2d");

petalCanvas.width = window.innerWidth;
petalCanvas.height = window.innerHeight;

let petals = [];

function burstPetals(){

const container = document.querySelector(".phone-container");
const rect = container.getBoundingClientRect();

const centerX = rect.left + rect.width/2;
const centerY = rect.top + rect.height/2;

for(let i=0;i<90;i++){

const angle = Math.random()*Math.PI*2;
const speed = 2 + Math.random()*3;

petals.push({
x:centerX,
y:centerY,
vx:Math.cos(angle)*speed,
vy:Math.sin(angle)*speed,
size:6+Math.random()*6,
rotation:Math.random()*360,
rotationSpeed:Math.random()*4-2,
opacity:1
});

}

}

function drawPetals(){

petalCtx.clearRect(0,0,petalCanvas.width,petalCanvas.height);

petals.forEach(p=>{

petalCtx.save();

petalCtx.globalAlpha=p.opacity;

petalCtx.translate(p.x,p.y);
petalCtx.rotate(p.rotation*Math.PI/180);

petalCtx.fillStyle="rgba(255,182,193,0.9)";

petalCtx.beginPath();
petalCtx.ellipse(0,0,p.size*0.6,p.size,0,0,Math.PI*2);
petalCtx.fill();

petalCtx.restore();

p.x+=p.vx;
p.y+=p.vy;
p.rotation+=p.rotationSpeed;
p.opacity-=0.02;

});

petals=petals.filter(p=>p.opacity>0);

requestAnimationFrame(drawPetals);
}

drawPetals();

window.burstPetals = burstPetals;

});



  

function startSlider(sliderId, interval = 3500){

const slider = document.getElementById(sliderId);
const images = slider.querySelectorAll("img");

let index = 0;

setInterval(()=>{

images[index].classList.remove("active");

index = (index + 1) % images.length;

images[index].classList.add("active");

}, interval);

}

