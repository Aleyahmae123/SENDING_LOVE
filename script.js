// Handle envelope open
    const envelope = document.getElementById("envelope");
    const content = document.getElementById("content");

    envelope.addEventListener("click", () => {
      envelope.classList.add("open");
      setTimeout(() => {
        envelope.style.display = "none";
        content.style.display = "block";
      }, 600); // match with CSS animation duration
    });

    // Existing code
    const question = document.getElementById("question");
    const gif = document.getElementById("gif");
    const yesBtn = document.getElementById("yes-btn");
    const noBtn = document.getElementById("no-btn");

    const iframeElement = document.getElementById("soundcloud-widget");
    const widget = SC.Widget(iframeElement);

     yesBtn.addEventListener("click", () => {
      question.innerHTML = "I LOVE U 🥰";
      gif.src = "https://media.giphy.com/media/UMon0fuimoAN9ueUNP/giphy.gif";

      widget.play(); // Play music

      // Show the lyrics
      document.getElementById("lyrics").style.display = "block";

      // Hide the buttons after clicking yes
      yesBtn.style.display = "none";
      noBtn.style.display = "none";
    });

    noBtn.addEventListener("mouseover", () => {
      const noBtnRect = noBtn.getBoundingClientRect();
      const maxX = window.innerWidth - noBtnRect.width;
      const maxY = window.innerHeight - noBtnRect.height;

      const randomX = Math.floor(Math.random() * maxX);
      const randomY = Math.floor(Math.random() * maxY);

      noBtn.style.left = randomX + "px";
      noBtn.style.top = randomY + "px";
    });

    // Hearts effect
    function createHeart() {
      const heart = document.createElement("div");
      heart.classList.add("heart");
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = Math.random() * 5 + 5 + "s";
      heart.style.opacity = Math.random();

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 10000);
    }

    setInterval(createHeart, 500); // Create hearts every 0.5s