var arr = [{name: 'CSK',color:'yellow'}, {name: 'MI',color:'blue'}, {name: 'GT',color:'blue'}, {name: 'RCB',color:'red'}, {name: 'RR',color:'pink'}, {name: 'DC',color:'purple'}, {name: 'PBKS',color:'orange'}, {name: 'LSG',color:'blue'}, {name: 'SRH',color:'orange'}, {name: 'KKR',color:'lightblue'},]

var h1 = document.querySelector('h1')
var btn = document.querySelector('button')
btn.addEventListener('click', function () {
    var winner = Math.floor(Math.random() * arr.length)

    h1.innerHTML = arr[winner].name
    h1.style.backgroundColor = arr[winner].color
})