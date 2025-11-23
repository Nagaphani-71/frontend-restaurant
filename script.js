// Table Booking Form Handler
document.getElementById("booking-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("guest-name").value.trim();
  const guests = document.getElementById("guests").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const msg = document.getElementById("booking-message");

  if (name && guests && date && time) {
    msg.textContent = `Thank you, ${name}. Your table for ${guests} on ${date} at ${time} has been booked!`;
    msg.style.color = "green";
    this.reset();
  } else {
    msg.textContent = "Please fill in all fields.";
    msg.style.color = "red";
  }
});

// Contact Form Handler
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formMsg = document.getElementById("form-message");

  if (name && email && message) {
    formMsg.textContent = `Thanks for contacting us, ${name}! We'll reply soon.`;
    formMsg.style.color = "green";
    this.reset();
  } else {
    formMsg.textContent = "Please fill in all fields.";
    formMsg.style.color = "red";
  }
});
