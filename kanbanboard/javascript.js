const nazivZadatka = document.getElementById("nazivZadatka");
const opisZadatka = document.getElementById("opisZadatka");
const prioritet = document.getElementById("prioritet");
const dodajZadatak = document.getElementById("dodajZadatak");

const kolone = {
    "zaUraditi": document.getElementById("zaUraditi"),
    "uToku": document.getElementById("uToku"),
    "zavrseno": document.getElementById("zavrseno")
};

dodajZadatak.addEventListener("click", function () {
    const naziv = nazivZadatka.value.trim();
    const opis = opisZadatka.value.trim();
    const nivo = prioritet.value;

    if (naziv === "") {
        alert("Unesi naziv zadatka!");
        return;
    }

    napraviZadatak(naziv, opis, nivo, "zaUraditi");

    nazivZadatka.value = "";
    opisZadatka.value = "";
    prioritet.value = "Nizak";
});

function napraviZadatak(naziv, opis, nivo, status) {
    const kartica = document.createElement("div");
    kartica.className = "zadatak";

    const naslov = document.createElement("h4");
    naslov.textContent = naziv;

    const opisTekst = document.createElement("p");
    opisTekst.textContent = opis;

    const oznaka = document.createElement("div");
    oznaka.className = "prioritet";

    if (nivo === "Visok") {
        oznaka.classList.add("visok");
    } else if (nivo === "Srednji") {
        oznaka.classList.add("srednji");
    } else {
        oznaka.classList.add("nizak");
    }

    oznaka.textContent = "Prioritet: " + nivo;

    const dugmad = document.createElement("div");
    dugmad.className = "dugmad";

    const prethodni = document.createElement("button");
    prethodni.textContent = "← Nazad";
    prethodni.addEventListener("click", function () {
        promijeniStatus(kartica, status, -1, naziv, opis, nivo);
    });

    const sljedeci = document.createElement("button");
    sljedeci.textContent = "Dalje →";
    sljedeci.addEventListener("click", function () {
        promijeniStatus(kartica, status, 1, naziv, opis, nivo);
    });

    const obrisi = document.createElement("button");
    obrisi.textContent = "Obriši";
    obrisi.className = "dugmeBrisi";
    obrisi.addEventListener("click", function () {
        kartica.remove();
    });

    dugmad.appendChild(prethodni);
    dugmad.appendChild(sljedeci);
    dugmad.appendChild(obrisi);

    kartica.appendChild(naslov);
    kartica.appendChild(opisTekst);
    kartica.appendChild(oznaka);
    kartica.appendChild(dugmad);

    kolone[status].appendChild(kartica);
}

function promijeniStatus(kartica, status, pomak, naziv, opis, nivo) {
    const redoslijed = ["zaUraditi", "uToku", "zavrseno"];
    const trenutniIndex = redoslijed.indexOf(status);
    const noviIndex = trenutniIndex + pomak;

    if (noviIndex < 0 || noviIndex >= redoslijed.length) {
        return;
    }

    kartica.remove();
    napraviZadatak(naziv, opis, nivo, redoslijed[noviIndex]);
}