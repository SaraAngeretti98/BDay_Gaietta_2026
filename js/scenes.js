function showIntroScene(scene) {
    setBackground("bg-intro");
    createBokeh();
    const title = createElement("h1", "Hi Gaiaaaaa!!");
    const message = createElement("p", "I have a little surprise for you.");
    const button = createElement("button", "Open me ✨");
    title.classList.add("scene-title");
    message.classList.add("scene-message");
    button.classList.add("button");
    button.addEventListener("click", () => {
        // changeScene(showEnvelopeScene);
        changeScene(showTooEarlyScene);
    });
    scene.append(title, message, button);
}

function showTooEarlyScene(scene) {
    setBackground("bg-too-early");
    // 1. creo gli elementi
    const message = createElement("p", "");
    const messageReady = createElement("p", "You ready?");
    const openButton = createElement("button", "Yesss!");
    openButton.classList.add("open-button");
    message.classList.add("too-early-message");
    messageReady.classList.add("too-early-ready-message");
    const contentContainer = document.createElement("div");
    contentContainer.classList.add("too-early-container");
    // Data per sbloccare il regalo: 27 dicembre 2026 00:00:01, JavaScript inizia a contare da 0 i mesi
    const today = new Date();
    // const today = testBirthdayDate;
    // Data di sblocco del regalo
    const unlockDate = new Date(
        birthdayYear,
        birthdayMonth,
        birthdayDay,
        0, 0, 1
    );
    const isUnlocked = today >= unlockDate;

    if (isUnlocked) {
        changeScene(showBirthdayDayUnlockedScene);
        return;
    }

    // 2. imposto classi/event listener
    let clickAttempts = 0;
    openButton.addEventListener("click", () => {
        clickAttempts++;

        if (clickAttempts === 1) {
            openButton.style.transform = "scale(1.5)";
        } else if (clickAttempts === 2) {
            openButton.style.transform = "scale(2.0)";
        } else if (clickAttempts === 3) {
            openButton.style.transform = "scale(3.0)";
        } else if (clickAttempts === 4) {
            openButton.style.transform = "scale(5.0)";
        } else if (clickAttempts === 5) {
            openButton.style.transform = "scale(7.5)";
        } else if (clickAttempts === 6) {
            // openButton.style.transform = "scale(1.0)";
            // openButton.addEventListener("", () => {
                changeScene(showDaisyScene);
                // changeScene(showIntroScene);
            // });
        }
    });
    contentContainer.append(message, messageReady, openButton);
    scene.append(contentContainer);
}

function showDaisyScene(scene) {
    setBackground("bg-daisy");
    const message = createElement("p", earlyMessages[0]);
    message.classList.add("daisy-message");
    
    const button = createElement("button", "Go on ➡️");
    button.classList.add("button");
    const goBackButton = createElement("button", "Go back 🔙");
    goBackButton.classList.add("button", "hide");

    const buttonsContainer = document.createElement("div");
    buttonsContainer.classList.add("buttons-container");

    buttonsContainer.append(button, goBackButton);

    goBackButton.addEventListener("click", () => {
        changeScene(showIntroScene);
    });

    const daisyContainer = document.createElement("div");
    daisyContainer.classList.add("daisy-container");

    const daisyStartContainer = document.createElement("div");
    daisyStartContainer.classList.add("daisy-start-container");
    
    const daisyPetals = [];
    const daisyFallenPetals = [];
    
    let petalCount = 0;
    let growingPetal = 0;
    let clickCount = 0;

    // 7 petali normali e 7 petali che cadono
    for (let i = 0; i < 7; i++) {
        const daisyPetal = document.createElement("img");
        daisyPetal.src = "assets/images/daisy-petal.svg";
        daisyPetal.classList.add("daisy-petal", `daisy-petal-${i + 1}`);
        daisyPetals.push(daisyPetal);
        daisyStartContainer.append(daisyPetal);
        
        const daisyFallenPetal = document.createElement("img");
        daisyFallenPetal.src = "assets/images/daisy-fallen.svg";
        daisyFallenPetal.classList.add("daisy-fallen", `daisy-fallen-${i + 1}`, "hide");
        daisyFallenPetals.push(daisyFallenPetal);
        daisyContainer.append(daisyFallenPetal);
    }
    
    // centro della margherita
    const daisyCenter = document.createElement("img");
    daisyCenter.src = "assets/images/daisy-center.svg";
    daisyCenter.classList.add("daisy-center");
    
    daisyStartContainer.append(daisyCenter);
    daisyContainer.append(daisyStartContainer);

    scene.append(message, buttonsContainer, daisyContainer);

    button.addEventListener("click", () => {
        clickCount++;

        // Cambia messaggio a ogni click
        message.textContent = earlyMessages[clickCount % earlyMessages.length];

        // All'ottavo click compare il pulsante Go back
        if (clickCount === 8) {
            goBackButton.classList.remove("hide");
        }
    
        const currentPetal = petalCount;
    
        // Dal terzo click, il fallen precedente inizia a svolazzare
        if (clickCount > 1) {
            const fallingPetal = (currentPetal - 1 + 7) % 7;
    
            daisyFallenPetals[fallingPetal].classList.add("falling");
        }
    
        // Si stacca un nuovo petalo
        daisyPetals[currentPetal].classList.remove("petal-appear");
        daisyPetals[currentPetal].classList.add("petal-disappear");
    
        // Aggiorna l'indice del prossimo petalo da staccare
        petalCount = (petalCount + 1) % 7;
    
        // Dal sesto click in poi, ricresce un petalo
        if (clickCount >= 6) {
            daisyPetals[growingPetal].classList.remove("petal-disappear");
            daisyPetals[growingPetal].classList.add("petal-appear");
    
            daisyFallenPetals[growingPetal].classList.add("hide");
            daisyFallenPetals[growingPetal].classList.remove("falling", "fallen-appear");
    
            growingPetal = (growingPetal + 1) % 7;
        }

        // Compare il fallen corrispondente al petalo appena staccato
        daisyFallenPetals[currentPetal].classList.remove("hide", "falling");
        daisyFallenPetals[currentPetal].classList.add("fallen-appear");
    
        // Dal secondo click compare il fallen corrispondente al petalo
        // staccato al click precedente
        // if (clickCount > 1) {
        //     const fallenPetal = (currentPetal - 1 + 7) % 7;
    
        //     daisyFallenPetals[fallenPetal].classList.remove("hide", "falling");
        //     daisyFallenPetals[fallenPetal].classList.add("fallen-appear");
        // }
    });
}

function showBirthdayDayUnlockedScene(scene) {
    setBackground("bg-bday-unlocked");
    // 1. creo gli elementi
    const title = createElement("h1", "Happy Birthday!!! 🥳🎉");
    const message = createElement("p", "I've been waiting for you... 💛");
    const letsGoButton = createElement("button", "Let's go! ✨");
    title.classList.add("birthday-title");
    // 2. imposto classi/event listener
    letsGoButton.addEventListener("click", () => {
        changeScene(showCakeScene);
    });
    scene.append(title, message, letsGoButton);
}

// nuova funzione di supporto
function createCandle(position) {
    const candle = document.createElement("div");
    candle.classList.add("candle");
    
    candle.style.left = position + "%";
    
    const candleImage = document.createElement("img");
    candleImage.src = "assets/images/candle1.png";
    
    const flameImage = document.createElement("img");
    flameImage.src = "assets/images/flame1.png";
    flameImage.classList.add("flame");
    
    candle.append(candleImage, flameImage);
    
    return {
        element: candle,
        flame: flameImage
    };
}

// nuova funzione di supporto
function relightRandomCandle(candles) {
    const unlitCandles = candles.filter(
        candle => candle.flame.style.display === "none"
    );

    const randomIndex = Math.floor(Math.random() * unlitCandles.length);
    const candle = unlitCandles[randomIndex];

    candle.flame.style.display = "block";
}

let balloonContainer;
let balloon;

// nuova funzione di supporto
function showBalloonSequence() {
    balloonContainer = document.createElement("div");
    balloonContainer.classList.add("balloon-container");

    balloon = document.createElement("img");
    balloon.src = "assets/images/balloon-full.svg";
    balloon.classList.add("balloon-image", "balloon-appear");

    balloonContainer.append(balloon);
    document.body.append(balloonContainer);

    // Dopo la dissolvenza inizia il gonfiaggio
    setTimeout(() => {
        balloon.classList.remove("balloon-appear");
        balloon.classList.add("balloon-visible");
        balloon.classList.add("balloon-inflate");

        // Quando termina il gonfiaggio, cambia scena
        balloon.addEventListener("animationend", () => {
            changeScene(showEnvelopeScene);
        }, { once: true });
    }, 750);
}

function showCakeScene(scene) {
    setBackground("bg-cake");

    const title = createElement("h1", "Make a wish! ✨");
    title.classList.add("cake-title");
    
    const loading = createElement("p", "Preparing your cake...");
    loading.classList.add("cake-message");
    
    scene.append(title, loading);

    setTimeout(() => {
        const candlesHint = createElement("p", "Blow out all the candles!");
        candlesHint.classList.add("hide", "cake-message");

        const cakeContainer = document.createElement("div");
        cakeContainer.classList.add("cake-container", "hide");

        const cake = document.createElement("img");
        cake.src = "assets/images/cake-full3.svg";
        cake.classList.add("cake");

        cakeContainer.append(cake);
        scene.append(candlesHint);
        
        const candlePositions = [30, 40, 50, 60, 70];
        const candles = [];

        candlePositions.forEach(position => {
            const candle = createCandle(position);
            candles.push(candle);
            cakeContainer.append(candle.element);
        });

        cake.onload = () => {
            loading.remove();
            candlesHint.classList.remove("hide");
            candlesHint.classList.add("show");
            cakeContainer.classList.remove("hide");
        };

        let candlesLeft = 5;
        let prankCount = 0;
        const maxPranks = 5;

        candles.forEach(candle => {
            candle.element.addEventListener("click", () => {
                if (candle.flame.style.display === "none") {
                    return;
                }
                candle.flame.style.display = "none";
                candlesLeft--;

                if (candlesLeft === 0) {
                    prankCount++;

                    if (prankCount <= maxPranks) {
                        setTimeout(() => {
                            relightRandomCandle(candles);
                            candlesLeft = 1;
                        }, 750);
                    } else {
                        setTimeout(() => {
                            showBalloonSequence();
                        }, 250);
                    }
                }
            });
        });
        scene.append(cakeContainer);
    }, 250);
}

function showEnvelopeScene(scene) {
    setBackground("bg-envelope");
    const title = createElement("h1", "Happy birthday, Gaia! 🎉");
    const loading = createElement("p", "Just a little second...");
    title.classList.add("envelope-title");
    scene.append(title, loading);

    setTimeout(() => {
        const envelopeContainer = document.createElement("div");
        envelopeContainer.classList.add("envelope-container");

        // BUSTA
        const envelopeBack = document.createElement("img");
        envelopeBack.src = "assets/images/envelope-back.png";
        envelopeBack.classList.add("envelope-back");

        const paper = document.createElement("img");
        paper.src = "assets/images/letter-paper-empty.png";
        paper.classList.add("envelope-paper");

        paper.addEventListener("load", () => {
            // Il palloncino esplode
            balloon.src = "assets/images/balloon-popped.svg";
            balloon.classList.remove("balloon-inflate");
            balloon.classList.add("balloon-popped");
        
            // Rimane visibile per 2 secondi
            setTimeout(() => {
                balloonContainer.remove();
            }, 2000);
        }, { once: true });

        const letterText = document.createElement("div");
        letterText.classList.add("letter-text");

        letterText.innerHTML = `
            <p class="letter-date">27/12/2026</p>
            <p>Cara Gaia,</p>
            <p>tanti tanti auguri!</p>
            <p>Un altro anno è passato e sono davvero grata di poter festeggiare ancora una volta questo giorno con te. Ci tenevo a dedicarti qualche parola in più, perché sono contenta di averti nella mia vita e di aver avuto modo, nel tempo, di conoscerti sempre meglio.</p>
            <p>La tua vivacità e la tua dolcezza sono un po' come una pennellata di colore nelle mie giornate, portano leggerezza ed allegria nella mia quotidianità. Sono qualità che apprezzo tantissimo di te e che si accompagnano a tante altre cose che ammiro. Sei un vero role model per me, non soltanto come donna, ma soprattutto come informatica. Averti vicino, poter osservare il tuo percorso e vedere i traguardi che raggiungi è per me una continua fonte di ispirazione. Mi auguro di poter ottenere, un giorno, tanti dei successi che hai raggiunto tu, grazie alla tua bravura e al tuo impegno.</p>
            <p>E adesso si apre anche un nuovo capitolo professionale! Dopo tutto il tempo e l'energia che hai dedicato alla ricerca di un cambiamento, sono davvero felice che sia arrivata questa opportunità. Ti auguro di trovare nel nuovo lavoro tutto quello che speravi, di sentirti valorizzata e di toglierti tantissime soddisfazioni. Ma soprattutto ti auguro un anno pieno di successi anche al di fuori dell'ufficio, di nuove esperienze, belle sorprese e tutto ciò che ti rende felice.</p>
            <p>Buon compleanno, Gaietta! Ti meriti tante belle cose, dentro e fuori dal lavoro. Ti voglio bene!</p>
            <p class="letter-signature">Sara</p>
        `;

        const letter = document.createElement("div");
        letter.classList.add("letter");

        const letterWindow = document.createElement("div");
        letterWindow.classList.add("letter-window");

        letterWindow.append(letterText);

        letter.append(paper, letterWindow);

        const envelopeFront = document.createElement("img");
        envelopeFront.src = "assets/images/envelope-front.png";
        envelopeFront.classList.add("envelope-front");

        const envelopeFlapClose = document.createElement("img");
        envelopeFlapClose.src = "assets/images/envelope-flap-out.png";
        envelopeFlapClose.classList.add("envelope-flap-close");

        const envelopeFlapOpen = document.createElement("img");
        envelopeFlapOpen.src = "assets/images/envelope-flap-in.png";
        envelopeFlapOpen.classList.add("envelope-flap-open");

        // SIGILLO
        const sealContainer = document.createElement("div");
        sealContainer.classList.add("seal-container");
        
        const sealTop = document.createElement("img");
        sealTop.src = "assets/images/seal-top.png";
        sealTop.classList.add("seal-top");

        const sealBottom = document.createElement("img");
        sealBottom.src = "assets/images/seal-bottom.png";
        sealBottom.classList.add("seal-bottom");

        const sealLeft = document.createElement("img");
        sealLeft.src = "assets/images/seal-left.png";
        sealLeft.classList.add("seal-left");

        const sealRight = document.createElement("img");
        sealRight.src = "assets/images/seal-right.png";
        sealRight.classList.add("seal-right");

        sealContainer.append(sealTop, sealBottom, sealLeft, sealRight);
        
        const pieces = [
            sealTop,
            sealRight,
            sealBottom,
            sealLeft
        ];

        envelopeContainer.append(envelopeBack, letter, envelopeFront, envelopeFlapClose, envelopeFlapOpen, sealContainer);

        loading.remove();
        const scrollHint = createElement("p", "Scroll from the top to read more!");
        scrollHint.classList.add("hide");

        scene.append(scrollHint, envelopeContainer);

        if (paper.complete && paper.naturalWidth > 0) {
            paper.dispatchEvent(new Event("load"));
        }

        // animazioni
        let piecesLeft = 4;

        // nuova funzione di supporto
        function dropSealPieces() {
            let index = 0;
            setTimeout(() => {
                function next() {
                    if (index >= pieces.length) return;
                    const piece = pieces[index];
                    piece.classList.add("fall");
                    piece.addEventListener("animationend", () => {
                        index++;
                        if (index >= pieces.length) {
                            setTimeout(() => {
                                openEnvelope();
                            }, 50);
                            return;
                        }
                        next();
                    }, { once: true });
                }
                next();
            }, 375);
        }

        // nuova funzione di supporto
        function openEnvelope() {
            envelopeFlapClose.classList.add("close-flap-anim");
        
            envelopeFlapClose.addEventListener("animationend", () => {
                envelopeFlapOpen.classList.add("open-flap-anim");
            }, { once: true });
        
            setTimeout(() => {
                letter.classList.add("rise");

                letter.addEventListener("animationend", () => {
                    envelopeFront.classList.add("fade-out");
                    envelopeFlapClose.classList.add("fade-out");
                    envelopeFlapOpen.classList.add("fade-out");
                    envelopeBack.classList.add("fade-out");

                    setTimeout(() => {
                        letterText.classList.add("show");
                        sealContainer.remove();

                        setTimeout(() => {
                            scrollHint.classList.remove("hide");
                            scrollHint.classList.add("show");
                        }, 1250);
                    }, 1250);
                }, { once: true });
            }, 2000);
        }
    
        sealContainer.addEventListener("click", () => {
            if (piecesLeft === 4) {
                sealTop.classList.add("detach", "detach-top");
            }
            else if (piecesLeft === 3) {
                sealBottom.classList.add("detach", "detach-bottom");
            }
            else if (piecesLeft === 2) {
                sealRight.classList.add("detach", "detach-right");
            }
            else if (piecesLeft === 1) {
                sealLeft.classList.add("detach", "detach-left");
            }
            piecesLeft--;

            if (piecesLeft === 0) {
                dropSealPieces();
            }
        });
    }, 1875);
}

// funzione di supporto per gli sfondi
function setBackground(background) {
    document.body.classList.remove(
        "bg-intro",
        "bg-too-early",
        "bg-bday-unlocked",
        "bg-cake",
        "bg-envelope"
    );
    removeBokeh();
    document.body.classList.add(background);
}