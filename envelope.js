const envelope = document.getElementById('envelope');
const openbtn = document.getElementById('open-envelope');
const closebtn = document.getElementById('close-envelope');

openbtn.addEventListener('click', () => {
  envelope.classList.add('open');
});

closebtn.addEventListener('click', () => {
  envelope.classList.remove('open');
}); 