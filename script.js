const groups = document.querySelectorAll(".btn-group");

groups.forEach(group => {
  const buttons = group.querySelectorAll("button");

  buttons.forEach(button => {
    button.addEventListener("click", e => {
      e.preventDefault();

      buttons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
    });
  });
});
