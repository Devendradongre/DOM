let h2=document.querySelector('h2')
let btn = document.querySelector('button')

var flage =0;
btn.addEventListener('click',function(){
   if(flage == 0){
     h2.innerText = 'Request sending..'
    setTimeout(function() {
        h2.innerText = 'Friends'
        btn.innerHTML = 'Remove friend'
        h2.style.color = 'green'
        btn.style.backgroundColor = 'red'
    },2000)
    flage = 1;
   }
   else{
    h2.innerHTML = 'Stranger'
    btn.innerHTML = 'Add Friend'
    btn.style.backgroundColor = 'blue'
    flage = 0;
   }
}) 