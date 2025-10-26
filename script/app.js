const navBtn = document.querySelector(".nav__btn");
const navMenu = document.querySelector(".nav_menu");
let NavOpen = false;

navBtn.addEventListener("click", function () {
  if (NavOpen) {
    navBtn.classList.remove("nav__btn--open");
    navMenu.classList.remove("nav_menu--open");
    NavOpen = false;
  } else {
    navBtn.classList.add("nav__btn--open");
    navMenu.classList.add("nav_menu--open");
    NavOpen = true;
  }
});
