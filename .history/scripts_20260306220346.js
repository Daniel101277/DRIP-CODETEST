const { act } = require("react")

let prevButton = document.getElementById('prev')
let nextButton = document.getElementById('next')
let container = document.querySelector('.container')
let items = container.querySelectorAll('.list .item')
let indicator = document.querySelector('.indicators')
let dots = indicator.querySelectorAll('ul li')

let active = 0
let firstPosition = 0
let lestPosition = items.length -1


nextButton.onclick = () => {
   let itemOld = container.querySelector('.list .tem.active')
   itemOld.classList.remove('active')

   active = active + 1 > lastPosition ? 0 : active + 1
   items[active].classList.add('active')
}


prevButton.onclick = () => {
 console.log("botão prev")

 
}

<script>

// código que já existia

let next = document.querySelector('.next')
let prev = document.querySelector('.prev')
let list = document.querySelector('.list')

next.onclick = () => {
    let items = document.querySelectorAll('.item')
    list.appendChild(items[0])
}

prev.onclick = () => {
    let items = document.querySelectorAll('.item')
    list.prepend(items[items.length - 1])
}

</script>