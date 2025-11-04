let menu = document.getElementById("Side")
let Side = document.getElementById("Bar")
let Close = document.getElementById("BarClose")

menu.addEventListener("click",function () {
     if(Side.style.width = "0px"){
        Side.style.width = "400px"
        Side.style.transition = "500ms"
    }
    else{
        Side.style.width = "0px"
    }
})


Close.addEventListener("click",function(){
    if(Side.style.width = "400px"){
        Side.style.width = "0px"
    }
})


const track = document.querySelector('.animate-scroll');
  if (track) {
    const host = track.parentElement;
    host.addEventListener('mouseenter', ()=> track.style.animationPlayState = 'paused');
    host.addEventListener('mouseleave', ()=> track.style.animationPlayState = 'running');
  }