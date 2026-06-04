const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
        <div style="
            height:100vh;
            background:pink;
            display:flex;
            justify-content:center;
            align-items:center;
            flex-direction:column;
            color:white;
            font-family:Arial;
            text-align:center;
        ">
            <h1>Yayyy! ❤️</h1>
            <h2>You are mine forever 😍</h2>
        </div>
    `;
});