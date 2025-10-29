document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("statusMsg").innerText = "✅ Your message has been sent successfully!";
  document.getElementById("contactForm").reset();
});

document.getElementById("backBtn").addEventListener("click", function() {
  window.location.href = "home.html";
});
