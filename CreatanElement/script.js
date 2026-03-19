let img = document.createElement('img')
let h1 = document.createElement('h1')
let ad = document.createElement('audio')
let main = document.querySelector('main')
let body = document.querySelector('body')

main.innerHTML = '<div class="page"> <button>create an element</button> </div>'
var page = document.querySelector('.page')
let btn = document.querySelector('button') // now button exists in DOM
btn.style.padding = '10px 20px'
btn.style.fontSize = '16px'
btn.style.cursor = 'pointer'
btn.style.backgroundColor = 'purple'
btn.style.borderRadius = '10px'
btn.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 1)'
btn.style.margin = '20px'
// page.style.display = 'flex'
// page.style.justifyContent = 'center'
// page.style.alignItems = 'bottom'
// page.style.height = '100vh'
page.style.position = 'absolute'


main.style.backgroundColor = 'white'
main.style.height = `800px`
main.style.width = `600px`
main.style.display = 'flex'
main.style.justifyContent = 'center'
main.style.alignItems = 'center'
main.style.flexDirection = 'column'
main.style.position = 'relative'
body.style.display = 'flex'
body.style.justifyContent = 'center'
body.style.alignItems = 'center'
body.style.height = '100vh'
body.style.backgroundColor = 'black'

btn.addEventListener('click',function(){
  img.setAttribute('src','https://media.tenor.com/Fp1se86-sXMAAAAM/dust-baby.gif')
  img.style.width = '200px'
  img.style.height = '200px'
  img.style.position = 'absolute'           // position relative to main
  img.style.top = '50px'                    // near top side
  img.style.left = '50%'
  img.style.transform = 'translateX(-50%)'
//   img.style.marginBottom = '10px'           // keeps some gap if using top/bottom

  if (!main.contains(img)) {
    main.appendChild(img)
  }

  main.appendChild(ad)
  ad.setAttribute('src','faaah (1).mp3')
  ad.play()
  
})
btn.addEventListener('click',function(){
    setTimeout(function(){
        main.removeChild(img)
        
    },2000)
  })
