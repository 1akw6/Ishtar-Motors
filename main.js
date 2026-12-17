// السلايد منيو
var menuBtn = document.getElementById("menuBtn");
var nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  var isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Show a thank-you message when a form is sent
function handleForm(formId, msgId, text) {
  var form = document.getElementById(formId);
  var msg = document.getElementById(msgId);
  if (!form) return; // this page does not have that form

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    msg.textContent = text;
    msg.classList.add("show");
    form.reset();

    setTimeout(function () {
      msg.classList.remove("show");
    }, 6000);
  });
}

handleForm("importForm", "successMsg", "✓ Request sent successfully! We will contact you soon.");
handleForm("contactForm", "contactMsg", "✓ Message sent! Thank you.");
