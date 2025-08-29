const trigger = document.getElementById('dropdown-trigger');
const image = document.getElementById('dropdown-image');

trigger.addEventListener('click', (event) => {
    event.stopPropagation();
    image.classList.toggle('show');
});