var tooltip = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
var tooltipList = tooltip.map(function (tooltipEl) {
  return new bootstrap.Tooltip(tooltipEl)
})

const container = document.querySelector('#tre-container');
const nextBtn1 = document.querySelector('.tre-next');
const prevBtn1 = document.querySelector('.tre-prev');

const card = document.querySelector('#tre-card-container');
const scrollAmount = card.offsetWidth + 20; 

nextBtn1.addEventListener('click', () => {
    container.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
    });
});

prevBtn1.addEventListener('click', () => {
    container.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
    });
});

const container1 = document.querySelector('#collection-container');
const nextBtn2 = document.querySelector('.coll-next');
const prevBtn2 = document.querySelector('.coll-prev');

const card1 = document.querySelector('#coll-card-container');
const scrollAmount1 = card1.offsetWidth + 20; 

nextBtn2.addEventListener('click', () => {
    container1.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
    });
});

prevBtn2.addEventListener('click', () => {
    container1.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
    });
});


let fullNav = document.querySelector(".nav-1")
let toggle_btn = document.querySelector('.toggle-btn');
let nav_left = document.querySelector(".nav-left");
let nav_right = document.querySelector(".nav-right");

window.addEventListener('scroll', () => {
    let scroll = window.scrollY;
    let scroll_fix = 66.40;
    if (scroll > scroll_fix) 
    {
        // toggle_btn.classList.remove("hideNav");
        toggle_btn.classList.add("showNav");
        nav_left.classList.remove("showNav");
        nav_right.classList.remove("showNav");
        nav_left.classList.add("hideNav");
        nav_right.classList.add("hideNav");
        // console.log(window.screen)
        fullNav.classList.add('btwshow')
    }

    else
        {
        nav_left.classList.remove("hideNav");
        nav_right.classList.remove("hideNav");
        toggle_btn.classList.remove("showNav");
        fullNav.classList.remove('btwshow')
    }
    
});

toggle_btn.addEventListener("click", function(){

    nav_left.classList.remove("hideNav");
    nav_right.classList.remove("hideNav");
    toggle_btn.classList.remove("showNav");

    nav_left.classList.add("showNav");
    nav_right.classList.add("showNav");
    toggle_btn.classList.add("hideNav");
    fullNav.classList.remove('btwshow')
    console.log("click")

});

const arr = document.querySelector('#arr-up');

window.addEventListener('scroll',()=>{
  const currentScroll = window.scrollY;
  if(currentScroll > 0){
    arr.classList.add('show-arr');
  }
  else{
    arr.classList.remove('show-arr');
  }

})

arr.addEventListener('click',()=>{
   window.scrollTo({
    top:0,
    behavior:"smooth"
   })
})