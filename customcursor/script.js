let cursore = document.querySelector('.cursore')
let main = document.querySelector('#main')
 main.addEventListener(`mousemove`,function(dets){
    cursore.style.left = dets.x + "px"
      cursore.style.top = dets.y + "px"
 })
 