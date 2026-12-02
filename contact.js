/*
  LESSON 2, PART 2: CONTACT FORM

  Think of a clerk at a filing counter:
    1. You hand over the form              (the visitor presses "Send message")
    2. The clerk checks every box          (is anything missing or wrong?)
    3. If something is wrong, it comes back with a note saying what to fix
    4. If everything is fine, it is passed on
*/

// Where the messages should go. Change it here and it changes everywhere below.
const MY_EMAIL = "preetham.sas12@gmail.com";

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

// RULES: each function looks at what was typed and gives back ("returns") an error message.
// An empty message "" means: no problem.
function checkName(text) {
  if (text === "") {
    return "Please enter your name.";
  }
  return "";
}

function checkEmail(text) {
  if (text === "") {
    return "Please enter your email.";
  }
  // This is a PATTERN. It means:  something @ something . something  (with no spaces)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(text)) {
    return "Please check your email. It should look like name@example.com.";
  }
  return "";
}

function checkMessage(text) {
  if (text === "") {
    return "I'm happy to read your message, but please write something first.";
  }
  if (text.length < 20) {
    return "Please write a little more (at least 20 characters).";
  }
  return "";
}

// Shows the error under a box, or clears it when the message is "".
// id is "name", "email" or "message", so id + "-error" becomes "name-error" and so on.
function showError(id, errorText) {
  const box = document.getElementById(id);
  document.getElementById(id + "-error").textContent = errorText;
  box.setAttribute("aria-invalid", errorText !== "");   // turns the border red (see style.css)
}

// Builds a link that opens an email with everything filled in.
// encodeURIComponent makes spaces, & and new lines safe to put inside a link.
function buildEmailLink(name, email, message, phone) {
  const subject = "Website message from " + name;
  const body = message + "\r\n\r\n" + "From: " + name + "\r\n" + "Email: " + email + "\r\n" + "Phone: " + phone;   // \r\n = new line
  return "mailto:" + MY_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
}

// WAIT until someone presses "Send message" (the form's "submit" event).
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the browser's normal habit of reloading the page
  formStatus.textContent = "";

  // READ what was typed. trim() removes extra spaces at the start and end.
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const phone = document.getElementById("phone").value.trim();

  // CHECK every box and show any errors.
  const nameError = checkName(name);
  const emailError = checkEmail(email);
  const messageError = checkMessage(message);
  showError("name", nameError);
  showError("email", emailError);
  showError("message", messageError);

  // If something is wrong, move to the first box with a mistake and STOP here ("return").
  const firstMistake = contactForm.querySelector('[aria-invalid="true"]');
  if (firstMistake) {
    firstMistake.focus();
    return;
  }

  // Everything is fine: open the visitor's email app.
  window.location.href = buildEmailLink(name, email, message, phone);
  formStatus.textContent = "Your email app should open now. Press Send there. " +
    "If nothing opened, please write to " + MY_EMAIL + ".";
});