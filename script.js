document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        window.scrollTo({
            top: targetSection.offsetTop - 50,
            behavior: "smooth"
        });
    });
});

const text = "GAYATRI TAGAD";
let i = 0;
const speed = 100; // अक्षर दिसायचा वेग (ms)

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}

window.onload = typeWriter;

// Dark Mode Toggle
// const toggleBtn = document.createElement("button");
// toggleBtn.innerText = "🌙 Dark Mode";
// toggleBtn.style.position = "fixed";
// toggleBtn.style.bottom = "20px";
// toggleBtn.style.right = "20px";
// toggleBtn.style.padding = "10px 15px";
// toggleBtn.style.border = "none";
// toggleBtn.style.borderRadius = "8px";
// toggleBtn.style.cursor = "pointer";
// toggleBtn.style.background = "#444";
// toggleBtn.style.color = "#fff";
// document.body.appendChild(toggleBtn);

// toggleBtn.addEventListener("click", () => {
//     document.body.classList.toggle("dark-mode");
//     if (document.body.classList.contains("dark-mode")) {
//         toggleBtn.innerText = "☀️ Light Mode";
//     } else {
//         toggleBtn.innerText = "🌙 Dark Mode";
//     }
// });

// // Dark Mode CSS
// const darkModeStyle = document.createElement("style");
// darkModeStyle.innerHTML = `
//   .dark-mode {
//     background: #121212;
//     color: #eaeaea;
//   }
//   .dark-mode header, 
//   .dark-mode footer {
//     background: #000;
//   }
//   .dark-mode .skills,
//   .dark-mode .education,
//   .dark-mode .contact {
//     background: #1e1e1e;
//     box-shadow: 0 0 10px rgba(255,255,255,0.1);
//   }
// `;
// document.head.appendChild(darkModeStyle);