const message = `Mezzaluna azka haura.\n I just want you to know, I still love u.\n\nWe both tried. We both cared. I loved you deeply, and letting you go doesn’t mean I’ve stopped. It just means I care enough to set you free.\n\nSometimes love means letting go, not holding on. I let you go with love, not with anger.\n\nI only hope that in the dark of night in a thousand million days from now, beneath the starry stars, you will think of coming back to me. 
"M Fatih L"`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
