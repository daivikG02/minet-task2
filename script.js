var siteHead = document.getElementById("siteHead");
var menuBtn = document.getElementById("menuBtn");
var mainMenu = document.getElementById("mainMenu");
var menuLinks = document.querySelectorAll(".menu-a");
var msgForm = document.getElementById("msgForm");
var pageBlocks = document.querySelectorAll("section[id]");

function headShadow() {
  if (window.scrollY > 20) {
    siteHead.classList.add("stuck");
  } else {
    siteHead.classList.remove("stuck");
  }
  pickActiveLink();
}

menuBtn.onclick = function () {
  var open = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", open ? "false" : "true");
  if (open) {
    mainMenu.classList.remove("open");
    document.body.style.overflow = "";
  } else {
    mainMenu.classList.add("open");
    document.body.style.overflow = "hidden";
  }
};

for (var i = 0; i < menuLinks.length; i++) {
  menuLinks[i].onclick = function () {
    menuBtn.setAttribute("aria-expanded", "false");
    mainMenu.classList.remove("open");
    document.body.style.overflow = "";
  };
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

if (msgForm) {
  msgForm.onsubmit = function (ev) {
    ev.preventDefault();
    window.open("https://themis.in/index.cfm?pageid=8", "_blank");
  };
}

window.onresize = function () {
  if (window.innerWidth > 768) {
    menuBtn.setAttribute("aria-expanded", "false");
    mainMenu.classList.remove("open");
    document.body.style.overflow = "";
  }
};

window.onscroll = headShadow;
headShadow();
