
function createBokeh() {
    const container = document.getElementById("bokeh-container");
    container.classList.add("active");
    container.replaceChildren();

    const numberOfDots = 100;
    
    const colors = [
        "rgba(242, 145, 132, 0.42)", // salmone
        "rgba(255, 190, 160, 0.38)", // pesca
        "rgba(255, 230, 150, 0.48)", // giallo pastello
        "rgba(255, 248, 225, 0.50)", // crema
        "rgba(165, 215, 185, 0.38)", // verde menta
        "rgba(165, 205, 235, 0.38)"  // azzurro pastello
    ];

    for (let i = 0; i < numberOfDots; i++) {
        const dot = document.createElement("span");
        dot.classList.add("bokeh-dot");

        // posizione
        dot.style.left = Math.random() * 100 + "%";
        dot.style.top = Math.random() * 100 + "%";

        // dimensione
        const size = Math.random() * 35 + 15;
        dot.style.width = size + "px";
        dot.style.height = size + "px";

        // colore
        dot.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        // profondità diversa
        dot.style.filter = `blur(${Math.random() * 2 + 1}px)`;

        // animazione non sincronizzata
        dot.style.animationDelay =
            Math.random() * 5 + "s";
        dot.style.animationDuration =
            Math.random() * 5 + 6 + "s";

        container.appendChild(dot);
    }
}

function removeBokeh() {
    const container = document.getElementById("bokeh-container");
    container.classList.remove("active");
    container.replaceChildren();
}
