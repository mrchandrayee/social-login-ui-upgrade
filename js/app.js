const toast = document.getElementById("toast");
let toastTimer;
function notify(provider) {
  toast.textContent = provider === "Phone or email"
    ? "Phone or email sign-in selected — connect your authentication flow here."
    : `${provider} sign-in selected — configure OAuth credentials to enable authentication.`;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
document.querySelectorAll("[data-provider]").forEach(button => {
  button.addEventListener("click", () => notify(button.dataset.provider));
});
