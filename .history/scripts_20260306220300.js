<script>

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