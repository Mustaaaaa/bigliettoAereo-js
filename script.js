const totaleNumeroBiglietti = document.getElementById("totale_numero_biglietti");
const biglietto = document.getElementById("biglietto");





let n = 1;

totaleNumeroBiglietti.innerHTML = n;

if (n === 1) {

    generaBiglietto();

};

function generaBiglietto() {
    const nuovoBiglietto = document.createElement("div");

    nuovoBiglietto.className = "biglietto relative border-2 rounded-lg px-18 py-10 flex justify-center gap-6 items-start ";

    nuovoBiglietto.innerHTML = `


        <button onclick="rimuoviBigliettoScelto(this)" class="btn-elimina-biglietto absolute right-3 top-3 text-white text-xl cursor-pointer rounded-lg bg-gray-700 hover:bg-gray-900 active:bg-gray-700 w-10 aspect-square">
        X
        </button>

        <p class="numero_biglietto absolute left-3 top-3 text-white text-xl flex justify-center items-center rounded-lg bg-gray-700 w-10 aspect-square">${n}</p>


        <div class="flex flex-col w-1/2 gap-2">

            <div class="flex flex-col">

                <div class="flex">

                    <label for="nome_${n}" class="w-20">Nome</label>
                    <input oninput="resetErrore(this)" id="nome_${n}" name="nome" type="text" class="nome rounded-lg border-2 px-1">

                </div>

                <p class="errore-nome hidden text-red-600 text-sm">Inserisci un nome valido</p>

            </div>

            <div class="flex flex-col">

                <div class="flex">

                    <label for="cognome_${n}" class="w-20">Cognome</label>
                    <input oninput="resetErrore(this)" id="cognome_${n}" name="cognome" type="text" class="cognome rounded-lg border-2 px-1">

                </div>

                <p class="errore-cognome hidden text-red-600 text-sm ">Inserisci un cognome valido</p>

            </div>

        </div>

        <div class="contenitore-eta-prezzo flex flex-col w-1/2 gap-2">

            <div class="flex flex-col">

                <div class="flex">
                
                    <label for="eta_${n}" class="w-20">Età </label>
                    <input oninput="calcoloPrezzoSingoloBiglietto(this), resetErrore(this)" id="eta_${n}" name="eta" type="number" min="1" class="eta rounded-lg border-2 px-1">

                </div>

                <p class="errore-eta hidden text-red-600 text-sm ">Inserisci un'età valida</p>

            </div>

            <div class="flex">

                <p class="flex"> <span class="w-20 h-7">Prezzo: </span> <span class="prezzo">0€</span></p>
            
            </div>


    `;

    biglietto.appendChild(nuovoBiglietto);

};

function aumenta() {

    if (n < 7) {

        n++;

        totaleNumeroBiglietti.innerHTML = n;

        generaBiglietto();

    };

};

function ottieniUltimoBiglietto() {

    return biglietto.lastElementChild;

};

function rimuoviUltimoBiglietto() {

    const ultimoBiglietto = ottieniUltimoBiglietto();

    if (ultimoBiglietto) {

        ultimoBiglietto.remove();

    };


};

function diminuisci() {

    if (n > 1) {

        n--;

        totaleNumeroBiglietti.innerHTML = n;

        rimuoviUltimoBiglietto();

        calcolaTotale();

    };

};

function rimuoviBigliettoScelto(bottone) {

    if (n > 1) {

        const bigliettoSceltoDaRimuovere = bottone.closest(".biglietto");

        bigliettoSceltoDaRimuovere.remove();

        n--;

        totaleNumeroBiglietti.innerHTML = n;
        aggiornaNumeriBiglietti();

        calcolaTotale();

    } else if (n === 1) {

        alert("stop");

    };

};

function aggiornaNumeriBiglietti() {

    document.querySelectorAll(".numero_biglietto").forEach((el, i) => {

        el.textContent = i + 1;

    });

};

function calcoloPrezzoSingoloBiglietto(inputEta) {

    const bigliettoCorrente = inputEta.closest(".biglietto");
    const prezzoSingoloBiglietto = bigliettoCorrente.querySelector(".prezzo");
    const valoreEta = parseInt(inputEta.value);

    if (isNaN(valoreEta) || valoreEta < 1 || valoreEta > 120) {

        inputEta.value = "";

        prezzoSingoloBiglietto.textContent = "0€";

        calcolaTotale();

        return;

    };

    prezzoSingoloBiglietto.textContent = valoreEta < 18 ? "10€" : "20€";

    calcolaTotale();

};

function calcolaTotale() {

    const tuttiIPrezzi = document.querySelectorAll(".prezzo");

    let prezzoTotale = 0;

    tuttiIPrezzi.forEach(p => {

        const valorePrezzoTotale = parseInt(p.textContent);

        if (!isNaN(valorePrezzoTotale)) prezzoTotale += valorePrezzoTotale;

    });

    document.getElementById("prezzo_totale").textContent = prezzoTotale + "€";

};

function btnInvioConfermaAcquistoBiglietti() {

    const bannerConfermaAcquistoBiglietti = document.getElementById("banner_conferma_acquisto_biglietti");

    if (!validazioneDati()) {
        
        return;

    };
    

    bannerConfermaAcquistoBiglietti.classList.remove("hidden");

};

function btnChiusuraConfermaAcquistoBiglietti() {

    location.reload();

};

function validazioneDati() {

    let inputValido = true;

    const biglietti = document.querySelectorAll(".biglietto");

    biglietti.forEach(biglietto => {

        const regexNomeECognome = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,}$/;

        const nome = biglietto.querySelector(".nome");
        const cognome = biglietto.querySelector(".cognome");
        const eta = biglietto.querySelector(".eta");

        const erroreNome = biglietto.querySelector(".errore-nome");
        const erroreCognome = biglietto.querySelector(".errore-cognome");
        const erroreEta = biglietto.querySelector(".errore-eta");

        nome.classList.remove("bg-red-100", "border-red-700");
        cognome.classList.remove("bg-red-100", "border-red-700");
        eta.classList.remove("bg-red-100", "border-red-700");

        erroreNome.classList.add("hidden");
        erroreCognome.classList.add("hidden");
        erroreEta.classList.add("hidden");

        if (!regexNomeECognome.test(nome.value.trim())) {

            nome.classList.add("bg-red-100", "border-red-700");

            erroreNome.classList.remove("hidden");

            inputValido = false;

        };

        if (!regexNomeECognome.test(cognome.value.trim())) {

            cognome.classList.add("bg-red-100", "border-red-700");

            erroreCognome.classList.remove("hidden");

            inputValido = false;

        };

        const valoreEta = parseInt(eta.value);
        if (isNaN(valoreEta) || valoreEta < 1 || valoreEta > 110) {

            eta.classList.add("bg-red-100", "border-red-700");

            erroreEta.classList.remove("hidden");

            inputValido = false;

        };

    });

    return inputValido;
};

function resetErrore(input) {

    input.classList.remove("bg-red-100", "border-red-700");

    const errore = input.parentElement.parentElement.querySelector("p");

    if (errore) {

        errore.classList.add("hidden");

    };
};
