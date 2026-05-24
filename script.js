// mis site - nav + scroll stuff
var siteHead = document.getElementById("siteHead");
var menuBtn = document.getElementById("menuBtn");
var mainMenu = document.getElementById("mainMenu");
var menuLinks = document.querySelectorAll(".menu-a");
var msgForm = document.getElementById("msgForm");
var pageBlocks = document.querySelectorAll("section[id]");
var fadeEls = document.querySelectorAll(".fade-in");

function headShadow() {
  if (window.scrollY > 20) {
    siteHead.classList.add("stuck");
  } else {
    siteHead.classList.remove("stuck");
  }
  pickActiveLink();
}

menuBtn.addEventListener("click", function () {
  var open = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", open ? "false" : "true");
  mainMenu.classList.toggle("open");
  document.body.style.overflow = open ? "" : "hidden";
});

for (var i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener("click", function () {
    menuBtn.setAttribute("aria-expanded", "false");
    mainMenu.classList.remove("open");
    document.body.style.overflow = "";
  });
}

function pickActiveLink() {
  var y = window.scrollY + 120;
  for (var s = 0; s < pageBlocks.length; s++) {
    var block = pageBlocks[s];
    var id = block.getAttribute("id");
    if (y >= block.offsetTop && y < block.offsetTop + block.offsetHeight) {
      for (var j = 0; j < menuLinks.length; j++) {
        menuLinks[j].classList.remove("active");
        if (menuLinks[j].getAttribute("href") === "#" + id) {
          menuLinks[j].classList.add("active");
        }
      }
    }
  }
}

var obs = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

fadeEls.forEach(function (el) {
  obs.observe(el);
});

if (msgForm) {
  msgForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    window.open(
      "https://themis.in/index.cfm?pageid=8",
      "_blank",
      "noopener,noreferrer"
    );
  });
}

window.addEventListener("resize", function () {
  if (window.innerWidth > 768) {
    menuBtn.setAttribute("aria-expanded", "false");
    mainMenu.classList.remove("open");
    document.body.style.overflow = "";
  }
});

window.addEventListener("scroll", headShadow, { passive: true });
headShadow();
