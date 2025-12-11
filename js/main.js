const navToggle =document.getElementById('nav-toggle');
const navBar = document.getElementById('nav-menu');
const navClose = document.querySelector('.nav_close');

// Add show menu
navToggle.addEventListener('click',() => {
    navBar.classList.add('show_menu')
})

// Remove show menu
navClose.addEventListener('click',()=> {
    navBar.classList.remove('show_menu')
})