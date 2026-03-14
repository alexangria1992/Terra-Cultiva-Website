import {
  createIcons,
  Menu,
  X,
  ArrowUpRight,
} from "https://unpkg.com/lucide@latest/dist/esm/lucide.js";

const menuLinks = [
  { title: "Home", href: "#" },
  { title: "About Us", href: "#about" },
  { title: "Our Services", href: "#services" },
  { title: "Case Studies", href: "#casestudy" },
  { title: "Journal", href: "#blogs" },
  { title: "Contact", href: "#footer" },
];

const nav = document.getElementById("navbar");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuLinks = document.querySelector(".mobile-menu__links");
const openMenuBtn = document.getElementById("openMenuBtn");
const closeMenuBtn = document.getElementById("closeMenuBtn");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

openMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.add("is-open");
});

closeMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("is-open");
});

menuLinks.forEach((link) => {});

mobileMenuLinks.innerHTML = menuLinks
  .map((link, index) => {
    return `
    <div class="mobile-menu__link-row">
      <span class="mobile-menu__number">0 ${index + 1}</span>
      <a href="{link.href}"  class="mobile-menu__link transition-all">${link.title}</a>
      <i data-lucide="arrow-up-right" class="mobile-menu__arrow" ></i>
    </div>
  `;
  })
  .join("");

createIcons({
  icons: { Menu, X, ArrowUpRight },
});
