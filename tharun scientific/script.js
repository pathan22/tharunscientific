
// navbar

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");
const closeBtn = document.getElementById("close-btn");

menuBtn.addEventListener("click", () => {
  navLinks.classList.add("active");
  menuBtn.style.display = "none"; // 🔥 hide menu button
});

closeBtn.addEventListener("click", () => {
  navLinks.classList.remove("active");
  menuBtn.style.display = "block"; // 🔥 show again
});



// orderscript


{/* <script src="https://cdn.emailjs.com/dist/email.min.js"></script> */}

(function(){
  emailjs.init("EUKJDt9B9lE5kxi-f");
})();

function validateForm() {}
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const number = document.getElementById("number").value;
  const address = document.getElementById("address").value;
  

  if(name==="" || email==="" || message===""){
    alert("⚠️ Please fill out all fields!");


   } else {
    emailjs.send("service_epsdvkj","template_0otj9ls",{
      name: name,
      email: email,
      message: message,
      number: number,
      address: address
        }).then(function(response) {
      alert("✅ order sent successfully!");
    }, function(error) {
      alert("❌ Failed to send order: " + error.text);
    }); 
  }




//products


const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

cards.forEach(card => {
  card.style.opacity = 0;
  card.style.transform = "translateY(40px)";
  observer.observe(card);
});