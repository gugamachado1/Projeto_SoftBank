const header = document.getElementById('header')

function clickMenu() {
    if (itens.style.display == 'flex') {
        itens.style.display = 'none'
        header.style.backgroundColor = '#0F0B1F'
    } else {
        itens.style.display = 'flex'
        header.style.backgroundColor = '#6C3BFF'
    }
}