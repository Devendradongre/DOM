const elems = document.querySelectorAll('.elem')

elems.forEach((val) => {
    const img = val.querySelector('img')

    val.addEventListener('mouseenter', () => {
        img.style.opacity = '1'
    })

    val.addEventListener('mouseleave', () => {
        img.style.opacity = '0'
    })

    val.addEventListener('mousemove', (event) => {
        const x = event.offsetX
        const y = event.offsetY

        img.style.left = `${x}px`
        img.style.top = `${y}px`
    })
})