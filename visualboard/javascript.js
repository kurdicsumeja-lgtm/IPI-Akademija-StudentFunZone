const naslov = document.getElementById("naslov");
const opis = document.getElementById("opis");
const boja = document.getElementById("boja");
const dodaj = document.getElementById("dodaj");
const tabla = document.getElementById("tabla");
const prazno = document.getElementById("prazno");

dodaj.addEventListener("click", function () {
    const tekstNaslova = naslov.value.trim();
    const tekstOpisa = opis.value.trim();

    if (tekstNaslova === "" || tekstOpisa === "") {
        alert("Unesi naslov i opis svoje ideje!");
        return;
    }

    const kartica = document.createElement("div");
    kartica.className = "kartica";
    kartica.style.backgroundColor = boja.value;

    const noviNaslov = document.createElement("h3");
    noviNaslov.textContent = tekstNaslova;

    const noviOpis = document.createElement("p");
    noviOpis.textContent = tekstOpisa;

    const obrisi = document.createElement("button");
    obrisi.textContent = "Obriši karticu";

    obrisi.addEventListener("click", function () {
        kartica.remove();

        if (tabla.querySelectorAll(".kartica").length === 0) {
            tabla.appendChild(prazno);
        }
    });

    kartica.appendChild(noviNaslov);
    kartica.appendChild(noviOpis);
    kartica.appendChild(obrisi);

    prazno.remove();
    tabla.appendChild(kartica);

    naslov.value = "";
    opis.value = "";
});