document.addEventListener("DOMContentLoaded", function () {

    const akvarij = document.getElementById("akvarij");
    const bojaVode = document.getElementById("bojaVode");
    const dodajRibu = document.getElementById("dodajRibu");
    const dodajBiljku = document.getElementById("dodajBiljku");
    const dodajUkras = document.getElementById("dodajUkras");
    const obrisiElement = document.getElementById("obrisiElement");
    const sacuvaj = document.getElementById("sacuvaj");

    let odabraniElement = null;
    let brojRiba = 0;
    let brojBiljaka = 0;
    let brojUkrasа = 0;

    const ribice = ["🐠", "🐟", "🐡", "🦈", "🐬"];
    const biljke = ["🌿", "🌱", "🌾"];
    const ukrasi = ["🐚", "🏰"];

    // Dodavanje elemenata u akvarij
    function dodajElement(vrsta, simbol) {

        const element = document.createElement("div");

        element.className = "element " + vrsta;
        element.textContent = simbol;

        element.style.position = "absolute";
        element.style.left = (10 + Math.random() * 75) + "%";

        if (vrsta === "biljka") {
            element.style.bottom = "0";
        } else {
            element.style.top = (10 + Math.random() * 65) + "%";
        }

        element.style.fontSize = vrsta === "riba" ? "38px" : "42px";
        element.style.cursor = "grab";
        element.style.userSelect = "none";
        element.style.zIndex = "5";

        akvarij.appendChild(element);

        element.addEventListener("pointerdown", function (e) {
            if (e.button !== 0) return;

            e.preventDefault();

            odaberiElement(element);

            const pocetakX = e.clientX;
            const pocetakY = e.clientY;

            const pocetakLijevo = element.offsetLeft;
            const pocetakGore = element.offsetTop;

            element.setPointerCapture(e.pointerId);
            element.style.cursor = "grabbing";

            function pomjeri(ev) {
                const granice = akvarij.getBoundingClientRect();

                let novoLijevo =
                    pocetakLijevo + ev.clientX - pocetakX;

                let novoGore =
                    pocetakGore + ev.clientY - pocetakY;

                novoLijevo = Math.max(
                    0,
                    Math.min(novoLijevo, granice.width - element.offsetWidth)
                );

                novoGore = Math.max(
                    0,
                    Math.min(novoGore, granice.height - element.offsetHeight)
                );

                element.style.left = novoLijevo + "px";
                element.style.top = novoGore + "px";
                element.style.bottom = "auto";
            }

            function zavrsi() {
                element.style.cursor = "grab";
                element.removeEventListener("pointermove", pomjeri);
                element.removeEventListener("pointerup", zavrsi);
                element.removeEventListener("pointercancel", zavrsi);
                sacuvajStanje();
            }

            element.addEventListener("pointermove", pomjeri);
            element.addEventListener("pointerup", zavrsi);
            element.addEventListener("pointercancel", zavrsi);
        });

        sacuvajStanje();
    }
// Označavanje elementa
    function odaberiElement(element) {

        if (odabraniElement) {
            odabraniElement.style.outline = "none";
        }

        odabraniElement = element;
        element.style.outline = "3px dashed white";
        element.style.outlineOffset = "4px";
    }

    // Dodavanje ribica
    dodajRibu.addEventListener("click", function () {

        dodajElement(
            "riba",
            ribice[brojRiba % ribice.length]
        );

        brojRiba++;
    });

    // Dodavanje biljaka
    dodajBiljku.addEventListener("click", function () {

        dodajElement(
            "biljka",
            biljke[brojBiljaka % biljke.length]
        );

        brojBiljaka++;
    });

    // Dodavanje ukrasa
    dodajUkras.addEventListener("click", function () {

        dodajElement(
            "ukras",
            ukrasi[brojUkrasа % ukrasi.length]
        );

        brojUkrasа++;
    });

    // Brisanje odabranog elementa
    obrisiElement.addEventListener("click", function () {

        if (odabraniElement) {
            odabraniElement.remove();
            odabraniElement = null;
            sacuvajStanje();
        } else {
            alert("Prvo odaberi element koji želiš obrisati!");
        }
    });

    // Promjena boje vode
    bojaVode.addEventListener("input", function () {

        const boja = bojaVode.value;

        akvarij.style.background =
            "linear-gradient(to bottom, #d7f4ff, " +
            boja + ", #14558b)";

        sacuvajStanje();
    });

    // Animirani mjehurići
    function napraviMjehur() {

        const mjehur = document.createElement("span");

        mjehur.textContent = "○";
        mjehur.style.position = "absolute";
        mjehur.style.left = Math.random() * 95 + "%";
        mjehur.style.bottom = "0";
        mjehur.style.color = "rgba(255,255,255,0.7)";
        mjehur.style.fontSize = (12 + Math.random() * 18) + "px";
        mjehur.style.pointerEvents = "none";
        mjehur.style.zIndex = "2";

        akvarij.appendChild(mjehur);

        const trajanje = 4000 + Math.random() * 3000;

        mjehur.animate(
            [
                { transform: "translateY(0)", opacity: 0.8 },
                { transform: "translateY(-390px)", opacity: 0 }
            ],
            {
                duration: trajanje,
                easing: "linear"
            }
        );

        setTimeout(function () {
            mjehur.remove();
        }, trajanje);
    }

    setInterval(napraviMjehur, 800);

    // Animacija plivanja ribica
    function animirajRibe() {

        const sveRibe = document.querySelectorAll(".riba");

        sveRibe.forEach(function (riba, index) {

            if (riba.dataset.animirana) return;

            riba.dataset.animirana = "da";

            const pomjeranje = 12 + index * 3;

            riba.animate(
                [
                    { transform: "translateX(0)" },
                    { transform: "translateX(" + pomjeranje + "px)" },
                    { transform: "translateX(0)" }
                ],
                {
                    duration: 2500 + index * 300,
                    iterations: Infinity,
                    easing: "ease-in-out"
                }
            );
        });
    }

    const posmatrac = new MutationObserver(animirajRibe);

    posmatrac.observe(akvarij, {
        childList: true
    });

    // Čuvanje akvarija u memoriji preglednika
    function sacuvajStanje() {

        const elementi = [];

        document.querySelectorAll(".element").forEach(function (el) {

            elementi.push({
                vrsta: el.classList.contains("riba")
                    ? "riba"
                    : el.classList.contains("biljka")
                    ? "biljka"
                    : "ukras",
                simbol: el.textContent,
                lijevo: el.style.left,
                gore: el.style.top,
                dno: el.style.bottom
            });
        });

        const stanje = {
            boja: bojaVode.value,
            elementi: elementi
        };

        localStorage.setItem(
            "mojAquarium",
            JSON.stringify(stanje)
        );
    }

    // Vraćanje prethodno sačuvanog akvarija
    function ucitajStanje() {

        const sacuvano = localStorage.getItem("mojAquarium");

        if (!sacuvano) return;

        try {
            const stanje = JSON.parse(sacuvano);

            bojaVode.value = stanje.boja;
            akvarij.style.background =
                "linear-gradient(to bottom, #d7f4ff, " +
                stanje.boja + ", #14558b)";

            stanje.elementi.forEach(function (podatak) {

                dodajElement(
                    podatak.vrsta,
                    podatak.simbol
                );

                const element = akvarij.lastElementChild;

                element.style.left = podatak.lijevo;
                element.style.top = podatak.gore;
                element.style.bottom = podatak.dno;
            });

        } catch (greska) {
            console.log("Greška pri učitavanju akvarija:", greska);
        }
    }

   // Kreiranje slike akvarija za PNG i PDF
    function napraviSlikuAkvarija() {

        const sirina = akvarij.clientWidth;
        const visina = akvarij.clientHeight;

        const platno = document.createElement("canvas");

        platno.width = sirina * 2;
        platno.height = (visina + 65) * 2;

        const ctx = platno.getContext("2d");

        const voda = ctx.createLinearGradient(0, 0, 0, visina * 2);

        voda.addColorStop(0, "#9ce0f8");
        voda.addColorStop(1, bojaVode.value);

        ctx.fillStyle = voda;
        ctx.fillRect(0, 0, platno.width, visina * 2);

        ctx.fillStyle = "#e8c77e";
        ctx.fillRect(0, visina * 2, platno.width, 130);

        ctx.font = "64px Arial";
        ctx.textBaseline = "top";

        document.querySelectorAll(".element").forEach(function (el) {

            const x = el.offsetLeft * 2;
            const y = el.offsetTop * 2;

            ctx.fillText(el.textContent, x, y);
        });

        ctx.fillStyle = "#12345a";
        ctx.font = "bold 28px Arial";

        ctx.fillText(
            "Moj Aquarium - IPI Akademija",
            20,
            platno.height - 38
        );

        return platno;
    }

    // Spremanje akvarija kao PNG
    sacuvaj.addEventListener("click", function () {

        const platno = napraviSlikuAkvarija();
        const link = document.createElement("a");

        link.download = "moj-aquarium.png";
        link.href = platno.toDataURL("image/png");
        link.click();
    });

    // Spremanje akvarija kao PDF
    document.getElementById("sacuvajPDF").addEventListener("click", function () {

        const platno = napraviSlikuAkvarija();
        const slika = platno.toDataURL("image/png");

        const prozor = window.open("", "_blank");

        if (!prozor) {
            alert("Dozvoli otvaranje novog prozora za spremanje PDF-a.");
            return;
        }

        prozor.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Moj Aquarium</title>
                <style>
                    body {
                        text-align: center;
                        font-family: Arial;
                        padding: 20px;
                    }

                    img {
                        max-width: 100%;
                        height: auto;
                    }

                    @media print {
                        img {
                            max-height: 90vh;
                        }
                    }
                </style>
            </head>
            <body>
                <h2>Moj Aquarium - IPI Akademija</h2>
                <img src="${slika}" onload="window.print()">
            </body>
            </html>
        `);

        prozor.document.close();
    });

    // Posebna funkcija: hranjenje ribica
    document.getElementById("nahraniRibe").addEventListener("click", function () {

        const sveRibe = document.querySelectorAll(".riba");

        if (sveRibe.length === 0) {
            alert("Prvo dodaj barem jednu ribicu u akvarij!");
            return;
        }

        for (let i = 0; i < 8; i++) {

            const hrana = document.createElement("div");

            hrana.textContent = "🟠";
            hrana.style.position = "absolute";
            hrana.style.left = (10 + Math.random() * 80) + "%";
            hrana.style.top = "5px";
            hrana.style.fontSize = "18px";
            hrana.style.zIndex = "10";
            hrana.style.pointerEvents = "none";

            akvarij.appendChild(hrana);

            hrana.animate(
                [
                    { transform: "translateY(0)", opacity: 1 },
                    { transform: "translateY(250px)", opacity: 0.5 }
                ],
                {
                    duration: 3000,
                    easing: "ease-in"
                }
            );

            setTimeout(function () {
                hrana.remove();
            }, 3000);
        }

        alert("Njami! Ribice su upravo dobile hranu!");
    });

    // Učitavanje sačuvanog akvarija
    ucitajStanje();

});