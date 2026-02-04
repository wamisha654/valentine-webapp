function goToSuccess() {
  window.location.href = "success.html";
}

function moveNo() {
  const noBtn = document.querySelector(".no-btn");

  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
