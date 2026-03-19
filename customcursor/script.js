let cursore = document.querySelector('.cursore')
let main = document.querySelector('#main')
let h1 = document.querySelector('h1')
 main.addEventListener(`mousemove`,function(dets){
    cursore.style.left = dets.x + "px"
      cursore.style.top = dets.y + "px"
      
 })
 h1.addEventListener('mouseenter',function(){
      h1.style.backgroundImage = `url(https://images.unsplash.com/photo-1737505233631-f010838ffe77?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDR8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D)`
      h1.style.backgroundSize = `cover`
      h1.style.backgroundClip = `text`
      h1.style.webkitBackgroundClip = `text`
      h1.style.color = `transparent`
 })
 h1.addEventListener('mouseleave',function(){
  h1.style.backgroundImage = `url(https://plus.unsplash.com/premium_photo-1771195168401-0daa7741e045?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDU0fENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D)`
  h1.style.backgroundSize = `cover`
  h1.style.backgroundClip = `text`
  h1.style.webkitBackgroundClip = `text`
  h1.style.color = `transparent`
 })