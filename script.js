let txt = document.getElementById('h1')
let result = 0
function img(a) {
if (a == 'nxt') {
    result++
    txt.innerText = result
}else if (a == 'reset') {
    txt.innerText = 0
    result = ''
}else if (a == 'pre' && txt.innerText > 0) {
    result--
    txt.innerText = result
}
}