// Small, lightweight New Year celebration interaction.
(() => {
  const button = document.getElementById("celebrateButton");
  if (!button) return;

  button.addEventListener("click", () => {
    const symbols = ["✦", "✨", "💖", "🎉", "♡", "✧", "🥂"];
    for (let i = 0; i < 34; i++) {
      const spark = document.createElement("span");
      spark.className = "firework";
      spark.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      spark.style.left = `${45 + Math.random() * 10}%`;
      spark.style.top = `${42 + Math.random() * 16}%`;
      spark.style.setProperty("--dx", `${(Math.random() - .5) * 520}px`);
      spark.style.setProperty("--dy", `${(Math.random() - .5) * 460}px`);
      document.body.appendChild(spark);
      window.setTimeout(() => spark.remove(), 1900);
    }
    button.textContent = "A little magic, just for us 💗";
    window.setTimeout(() => {
      button.textContent = "Make a little magic ✨";
    }, 2600);
  });
})();
