(() => {
  const planButtons = document.querySelectorAll(".plan-card .btn");
  planButtons.forEach((button) => {
    button.addEventListener("click", () => {
      sessionStorage.setItem("h5SelectedPlan", button.closest(".plan-card").querySelector("h3").textContent);
    });
  });
})();
