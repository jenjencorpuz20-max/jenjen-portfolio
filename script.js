// smooth navigation (unchanged, preserves original behavior)
const navLinks = document.querySelectorAll(".nav-item");
const sections = {
  home: document.getElementById("home"),
  about: document.getElementById("about"),
  skills: document.getElementById("skills"),
  projects: document.getElementById("projects"),
  contact: document.getElementById("contact"),
};

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const sectionKey = link.getAttribute("data-section");
    if (sectionKey && sections[sectionKey]) {
      sections[sectionKey].scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// send message interactive demo (same as original validation, untouched)
const sendBtn = document.getElementById("sendMessageBtn");
if (sendBtn) {
  sendBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const nameField = document.getElementById("name");
    const emailField = document.getElementById("email");
    const messageField = document.getElementById("message");
    const name = nameField ? nameField.value.trim() : "";
    const email = emailField ? emailField.value.trim() : "";
    const msg = messageField ? messageField.value.trim() : "";

    if (!name || !email || !msg) {
      alert("💡 Please fill in your name, email, and message before sending.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      alert("📧 Please enter a valid email address.");
      return;
    }
    alert(
      `✨ Thanks ${name}! Your message has been received. I'll reach out soon. ✨`,
    );
    // optional: reset fields
    nameField.value = "";
    emailField.value = "";
    messageField.value = "";
  });
}
