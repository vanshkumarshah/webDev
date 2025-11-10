let k=document.getElementById('key');
document.addEventListener('keydown', function(event) {
    k.innerText +=event.key;
});
