const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    burger.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

const intro = document.getElementById("intro");
const btn = document.getElementById("startBtn");
const input = document.getElementById("nameInput");
const text = document.getElementById("welcomeText");

input.focus();

btn.onclick = startIntro;

input.addEventListener("keypress", e => {
  if(e.key === "Enter") startIntro();
});

function startIntro() {
  let name = input.value.trim();
  
  if(name === "") {
    input.style.border = "2px solid red";
    return;
  }
  
  input.style.opacity = "0";
  btn.style.opacity = "0";
  
  setTimeout(() => {
    input.style.display = "none";
    btn.style.display = "none";
  }, 400);
  
  text.innerHTML = '<div class="line1"></div><div class="line2"></div>';
  
  typeText(`Hai ${name}`, ".line1", () => {
    typeText("Welcome To My Portofolio Website", ".line2", () => {
      setTimeout(() => {
        intro.classList.add("hideIntro");
        startTypingHero();
        showHeroAnimation();
      }, 1800);
    });
  });
}

function typeText(sentence, selector, callback) {
  const el = document.querySelector(selector);
  let i = 0;
  
  function typing() {
    if(i < sentence.length) {
      el.innerHTML += sentence.charAt(i);
      i++;
      setTimeout(typing, Math.random() * 40 + 60);
    } else if(callback) {
      callback();
    }
  }
  
  typing();
}

function startTypingHero() {
  const el = document.getElementById("typing");
  const words = ["Programmer", "UI/UX Designer"];
  let wordIndex = 0;
  let charIndex = 0;
  
  function type() {
    if(charIndex < words[wordIndex].length) {
      el.innerHTML += words[wordIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, 80);
    } else {
      setTimeout(erase, 1500);
    }
  }
  
  function erase() {
    if(charIndex > 0) {
      el.innerHTML = words[wordIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, 40);
    } else {
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(type, 500);
    }
  }
  
  type();
}

function showHeroAnimation() {
  document.querySelector(".hero").classList.add("showHero");
}

const reveals = document.querySelectorAll(".reveal");

function show() {
  reveals.forEach(el => {
    let top = el.getBoundingClientRect().top;
    let win = window.innerHeight;
    if(top < win - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", show);

document.querySelectorAll("a").forEach(link => {
  link.onclick = e => {
    const href = link.getAttribute("href");
    if(href && href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) {
        target.scrollIntoView({behavior: "smooth"});
      }
    }
  };
});

const form = document.getElementById("form");
if(form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    
    const email = document.getElementById("email").value.trim();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();
    
    if(!name || !email || !phone || !message) {
      alert("Semua field harus diisi!");
      return;
    }
    
    const time = new Date().toLocaleString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
    
    document.getElementById("result").innerHTML = `
      <p><b>Waktu:</b> ${time}</p>
      <p><b>Nama:</b> ${name}</p>
      <p><b>Email:</b> ${email}</p>
      <p><b>Phone:</b> ${phone}</p>
      <p><b>Pesan:</b> ${message}</p>
    `;
    
    const toast = document.getElementById("toast");
    toast.style.display = "block";
    
    toast.onclick = () => {
      toast.style.display = "none";
    };
    
    form.reset();
  });
}

const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    tabs.forEach(b => b.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});
