console.log("hello")


const humburger = document.getElementById("hamburger")
const NavAfter = document.querySelector(".nav-after")
const NavBefore = document.querySelector(".nav-options")


function animation(params) {
    // if (NavBefore.classList.contains("animation", "animation-after")) {
    //     NavBefore.classList.remove("animation", "animation-after")
    //     NavBefore.classList.add("animation");
    //     setTimeout(() => {
    //         NavBefore.style.display = "none";
    //     }, 400);

    //     setTimeout(() => {
    //         NavAfter.style.display = "";
    //     }, 750);
    // }
     
    NavBefore.classList.add("animation")
     
     
   


}



hamburger.addEventListener("click", () => {

    // if (NavBefore.classList.contains("animation")) {
    //     NavAfter.style.display = "none"
    //     NavBefore.style.display = ""
    //     NavBefore.classList.add("animation-after")
    // }
                


    // else {
    //     NavBefore.classList.add("animation");
    //     setTimeout(() => {
    //         NavBefore.style.display = "none";
    //     }, 400);

    //     setTimeout(() => {
    //         NavAfter.style.display = "";
    //     }, 750);
    // }


    animation()







})

console.log(NavAfter.style.display === "none")