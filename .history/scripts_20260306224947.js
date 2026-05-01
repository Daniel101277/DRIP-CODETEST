let prevButton = document.querySelector('.prev')
let nextButton = document.querySelector('.next')

let container = document.querySelector('.container')
let items = container.querySelectorAll('.list .item')

let indicator = document.querySelector('.indicators')
let dots = indicator.querySelectorAll('ul li')
let number = indicator.querySelector('.number')

let active = 0
let lastPosition = items.length - 1


function updateSlider(){

    let itemOld = container.querySelector('.list .item.active')
    itemOld.classList.remove('active')

    let dotOld = indicator.querySelector('ul li.active')
    dotOld.classList.remove('active')

    items[active].classList.add('active')
    dots[active].classList.add('active')

    number.innerHTML = "0" + (active + 1)
}


nextButton.onclick = () => {

    active = active + 1 > lastPosition ? 0 : active + 1

    updateSlider()
}


prevButton.onclick = () => {

    active = active - 1 < 0 ? lastPosition : active - 1

    updateSlider()
}