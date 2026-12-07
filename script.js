const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const enquiry = document.getElementById("enquiry").value;
  const message = document.getElementById("message").value;

  const subject = encodeURIComponent("Website enquiry: " + enquiry);
  const body = encodeURIComponent(
    "Name: " + name +
    "\nEmail: " + email +
    "\nPhone: " + phone +
    "\nEnquiry: " + enquiry +
    "\n\nMessage:\n" + message
  );

  window.location.href =
    "mailto:rkrishnalifesciences@gmail.com?subject=" + subject + "&body=" + body;
});
