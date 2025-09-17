const menu = document.getElementById("smenu")
const navlinks = document.getElementById("navlinks");

menu.addEventListener("click", () => {
    navlinks.classList.toggle("open");
    menu.classList.toggle("active")
})