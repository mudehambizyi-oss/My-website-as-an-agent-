// Scroll to Apply Section
function scrollToApply() {
  document.getElementById("apply").scrollIntoView({ behavior: "smooth" });
}

// Testimonials Rotation
const testimonials = [
  "Rusangu changed my life. Easy application!",
  "Very affordable and welcoming university.",
  "Best decision I made for my future.",
  "Great support from the agent, highly recommend!",
  "Christian values integrated with academic excellence."
];

let index = 0;
const box = document.getElementById("testimonialBox");

function showTestimonial() {
  box.style.opacity = 0;
  setTimeout(() => {
    box.innerText = testimonials[index];
    box.style.opacity = 1;
    index = (index + 1) % testimonials.length;
  }, 500);
}

setInterval(showTestimonial, 5000);
showTestimonial();

// Form Submission with WhatsApp Redirect
const form = document.getElementById("appForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const country = document.getElementById("country").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const program = document.getElementById("program").value;

  if (!name || !country || !phone || !program) {
    msg.style.color = "red";
    msg.innerText = "Please fill in all fields";
    return;
  }

  msg.style.color = "green";
  msg.innerText = "Redirecting to WhatsApp...";
  const message = `New Application:%0AName: ${name}%0ACountry: ${country}%0APhone: ${phone}%0AProgram: ${program}`;
  setTimeout(() => {
    window.open(`https://wa.me/260973053584?text=${message}`, "_blank");
  }, 1000);
});