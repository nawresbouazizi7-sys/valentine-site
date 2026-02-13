const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const mainContent = document.getElementById("mainContent");

// Quand il clique sur YES
yesBtn.addEventListener("click", function() {
    mainContent.innerHTML = `
        <h1>Thank you for saying Yes حميمتي 💖</h1>
        <video width="350" autoplay controls>
            <source src="images/video.mp4" type="video/mp4">
            Your browser does not support the video tag.
        </video>
    `;
});

// Bouton NO qui fuit
noBtn.addEventListener("mouseover", function() {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});
