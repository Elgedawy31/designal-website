// I've made this function in 17/8/2025 to handle the event of the header on scroll to avoid useing SSR
// if you want to make any update on header you can use SSR
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("main-header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
});
