//control the sidebar (close or open)
let open = document.getElementById("open");
let close = document.getElementById("close");
let sidebar = document.querySelector(".sidebar");
// console.log(sidebar);

close.onclick = () => {
  sidebar.style.display = "none";
  sidebar.classList.add("hide");
  open.classList.remove("hide");
  close.classList.add("hide");
  open.style.display = "block";
};
open.onclick = () => {
  sidebar.style.display = "flex";
  sidebar.classList.remove("hide");
  open.classList.add("hide");
  close.classList.remove("hide");
  open.style.display = "none";
};

// switch lang function to switch the project language without create a nother html file
// using data attribute we can control and access the html elements
function switchLang(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  // console.log(`data-${lang}`);
  const elements = document.querySelectorAll("[data-ar]");
  console.log(elements);
  elements.forEach((element) => {
    element.textContent = element.getAttribute(`data-${lang}`);
  });
}
// another way  with one button
let currentLang = "en"; // نبدأ بالإنجليزي

function toggleLang() {
  const btn = document.getElementById("langBtn");

  if (currentLang === "en") {
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    currentLang = "ar";

    document.querySelectorAll("[data-ar]").forEach((el) => {
      el.textContent = el.dataset.ar;
    });
  } else {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";

    currentLang = "en";

    document.querySelectorAll("[data-en]").forEach((el) => {
      el.textContent = el.dataset.en;
    });
  }
}

// create scroll event
//start scroll
let btn_scroll = document.getElementById("scroll");
onscroll = function () {
  if (scrollY >= 400) {
    btn_scroll.classList.remove("hide");
  } else {
    btn_scroll.classList.add("hide");
  }
};
btn_scroll.onclick = function () {
  scroll({
    left: 0,
    top: 0,
    behavior: "smooth",
  });
};
// links
document.querySelectorAll("a[data-target]").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("data-target");
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});
// active the link
const navLinks = document.querySelectorAll("ul li a");

navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    // إزالة كلاس active من كل الروابط
    navLinks.forEach((link) => link.classList.remove("active"));

    // إضافة active للرابط الحالي
    this.classList.add("active");

    // الانتقال إلى القسم المطلوب
    const targetId = this.getAttribute("data-target");
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

//
// genarate the dark and light mode

window.addEventListener("DOMContentLoaded", () => {
  const savedMode = localStorage.getItem("theme"); //  'dark' أو 'light'
  const icon = document.querySelector("#mode i");

  if (savedMode === "dark") {
    document.body.classList.add("dark-mode");
    icon.classList.replace("bx-moon", "bx-sun");
  } else {
    document.body.classList.remove("dark-mode");
    icon.classList.replace("bx-sun", "bx-moon");
  }
});

function toggleDarkMode() {
  const icon = document.querySelector("#mode i");

  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    icon.classList.replace("bx-moon", "bx-sun");
    localStorage.setItem("theme", "dark");
  } else {
    icon.classList.replace("bx-sun", "bx-moon");
    localStorage.setItem("theme", "light");
  }
}

//begin mouseover event in home page
let home_info = document.getElementById("home-info");
home_info.onmouseover = () => {
  let home_saperator = document.getElementById("home-saperator");
  home_saperator.style.width = "90%";
  home_saperator.style.transition = " 0.5s ease";
};
// now on mouse leave
home_info.onmouseleave = () => {
  let home_saperator = document.getElementById("home-saperator");
  home_saperator.style.width = "35px";
  home_saperator.style.transition = " 0.5s ease";
};

// work section event
let work_cards = document.querySelectorAll(".work-card");
work_cards.forEach((card) => {
  card.onmouseover = () => {
    // get the card info elemnent to control it to display it or hide
    // we can access to the element with [parent.children[]]

    let card_info = card.children[0];
    // get img element
    let img = card.children[1];
    //get the saperator
    let line = card_info.children[1];

    // console.log(card_info);
    // card.classList.add("opacity-0-5");
    card_info.classList.remove("opacity-0");
    card_info.classList.add("opacity-0-5");
    card.style.backgroundColor = "#c07f50";
    img.classList.add("opacity-0-1");
    line.style.backgroundColor = "white";
    line.style.transition = " 0.2s ease";
    line.style.width = "90%";
  };
  // on mouse leave
  card.onmouseleave = () => {
    // get the card info elemnent to control it to display it or hide
    // we can access to the element with [parent.children[]]

    let card_info = card.children[0];
    // get img element
    let img = card.children[1];
    //get the saperator
    let line = card_info.children[1];

    // console.log(card_info);
    // card.classList.add("opacity-0-5");
    card_info.classList.add("opacity-0");
    card_info.classList.remove("opacity-0-5");
    img.classList.remove("opacity-0-1");
    line.style.transition = " 0.1s ease";
  };
});
// access to inputs placeholders to change the color
let inputs = document.querySelectorAll(".input");
// console.log(input[0].placeholder);
inputs.forEach((input) => {});
