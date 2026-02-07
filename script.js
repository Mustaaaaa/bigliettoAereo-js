const totaleNumeroBiglietti = document.getElementById("totale_numero_biglietti");
const biglietto = document.getElementById("biglietto");
const listaBiglietti = document.querySelectorAll(".biglietto");
const bannerConfermaAcquistoBiglietti = document.getElementById("banner_conferma_acquisto_biglietti");

let n = 1;

totaleNumeroBiglietti.innerHTML = n;

if (n === 1) {

    stampaBiglietto();

};

function stampaBiglietto() {

    biglietto.insertAdjacentHTML("beforeend", `

        <div id="form" class="biglietto relative border-2 h-50  rounded-lg p-10 flex flex-row gap-2 justify-center items-center ">
        
            <div>

                <button class="bottone-elimina-biglietto absolute right-3 top-3 text-white text-2xl cursor-pointer rounded-lg bg-gray-700 hover:bg-gray-900 active:bg-gray-700 w-10 aspect-square">X</button>
            
            </div>

            <div id="sezione_id_biglietto">
            
                <p class="numero_biglietto absolute left-3 top-3 text-white text-2xl flex justify-center items-center rounded-lg bg-gray-700 hover:bg-gray-900 w-10 aspect-square"></p>

            </div>

            <div class="flex flex-col gap-2 w-[calc(50%)] h-full">

                <div class="flex flex-col">

                    <div class="flex gap-2">

                        <label for="nome" class="w-20">Nome </label>
                        <input oninput="resetColoriInputNome(event)" name="nome" type="text" class="nome rounded-lg border-2 px-1">

                    </div>
                    <p class="errore-nome invisible text-red-600 "> Inserisci un nome valido</p>

                </div>

                <div class="flex flex-col">

                    <div class="flex gap-2">

                        <label for="cognome" class="w-20">Cognome </label>
                        <input oninput="resetColoriInputCognome(event)" name="cognome" type="text" class="cognome rounded-lg border-2 px-1">

                    </div>

                    <p class="errore-cognome invisible text-red-600 "> Inserisci un cognome valido</p>

                </div>

            </div>

            <div class="contenitore-eta-prezzo flex flex-col gap-2 w-[calc(50%)] h-full">

                <div class="flex flex-col">

                    <div class="flex gap-2">
                    
                        <label for="eta" class="w-20">Età </label>
                        <input oninput="resetColoriInputEta(event)" name="eta" type="number" min="1" class="eta rounded-lg border-2 px-1">

                    </div>

                    <p class="errore-eta invisible text-red-600 "> Inserisci un'età valida</p>

                </div>

                    <p class="flex"> <span class="w-20">Prezzo: </span> <span class="prezzo" ><span/> </p>
                
                </div>

        </div>

    `);



    const ultimoBiglietto = biglietto.lastElementChild;
    const bottoneEliminaBiglietto = ultimoBiglietto.querySelector(".bottone-elimina-biglietto");

    const inputEta = ultimoBiglietto.querySelector(".eta");
    const prezzoSingoloBiglietto = ultimoBiglietto.querySelector(".prezzo");

    inputEta.addEventListener("input", () => {

        const valoreEta = parseInt(inputEta.value)

        if (isNaN(valoreEta) || valoreEta < 1 || valoreEta > 110) {

            inputEta.value = "";

            prezzoSingoloBiglietto.textContent = "0€";

            calcolaTotale();

            return;

        };

        prezzoSingoloBiglietto.textContent = valoreEta < 18 ? 10 + "€" : 20 + "€";

        calcolaTotale();

    });

    bottoneEliminaBiglietto.addEventListener("click", () => {

        if (n > 1) {

            ultimoBiglietto.remove();

            n--;

            calcolaTotale();

            totaleNumeroBiglietti.textContent = n;

            aggiornaNumeriBiglietti();
        }

    });

    const numeroBiglietto = document.querySelector('.numero_biglietto');
    numeroBiglietto.textContent = n
};

function rimuoviUltimoBiglietto() {

    const ultimoBigliettoDaRimuovere = biglietto.children;

    if (ultimoBigliettoDaRimuovere.length > 0) {

        ultimoBigliettoDaRimuovere[ultimoBigliettoDaRimuovere.length - 1].remove();

    };


};


function chiusuraConfermaAcquistoBiglietti() {

    location.reload();

};

function aperturaConfermaAcquistoBiglietti() {

    if (!validazioneDati()) return;

    bannerConfermaAcquistoBiglietti.classList.remove("hidden");

};

function aumenta() {
    if (n < 7) {

        n++;

        totaleNumeroBiglietti.innerHTML = n;

        stampaBiglietto();

        aggiornaNumeriBiglietti();

    };

};


function diminuisci() {

    if (n > 1) {

        n--;

        totaleNumeroBiglietti.innerHTML = n;

        rimuoviUltimoBiglietto();

        calcolaTotale();

        aggiornaNumeriBiglietti();

    };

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

function aggiornaNumeriBiglietti() {

    const biglietti = document.querySelectorAll(".biglietto");

    biglietti.forEach((b, i) => {

        const numero = b.querySelector(".numero_biglietto");
        numero.textContent = i + 1;

    });
};

function validazioneDati() {

    const biglietti = document.querySelectorAll(".biglietto");
    let inputValido = true;

    for (let i = 0; i < biglietti.length; i++) {

        const nomeRegex = /^[a-zA-Z\s]+$/;
        const cognomeRegex = /^[a-zA-Z\s]+$/;

        const inputNome = biglietti[i].querySelector(".nome");
        const inputCognome = biglietti[i].querySelector(".cognome");
        const inputEta = biglietti[i].querySelector(".eta");
        const erroreNome = biglietti[i].querySelector(".errore-nome");
        const erroreCognome = biglietti[i].querySelector(".errore-cognome");
        const erroreEta = biglietti[i].querySelector(".errore-eta");

        if (nomeRegex.test(inputNome.value.trim())) {

            erroreNome.classList.add("invisible");
            inputNome.classList.remove("border-red-600", "bg-red-100");



        } else {

            erroreNome.classList.remove("invisible");
            inputNome.classList.add("border-red-600", "bg-red-100");

            inputValido = false;

        };

        if (cognomeRegex.test(inputCognome.value.trim())) {

            erroreCognome.classList.add("invisible");
            inputCognome.classList.remove("border-red-600", "bg-red-100");


        } else {

            erroreCognome.classList.remove("invisible");
            inputCognome.classList.add("border-red-600", "bg-red-100");

            inputValido = false;

        };

        if (inputEta.value) {

            erroreEta.classList.add("invisible");
            inputEta.classList.remove("border-red-600", "bg-red-100");


        } else {

            erroreEta.classList.remove("invisible");
            inputEta.classList.add("border-red-600", "bg-red-100");

            inputValido = false;

        };

    };

    return inputValido;

};

function resetColoriInputNome(event) {
    const errore = event.target.closest(".flex-col").querySelector(".errore-nome");

    event.target.classList.remove("border-red-600", "bg-red-100");
    errore.classList.add("invisible");


};

function resetColoriInputCognome(event) {
    const errore = event.target.closest(".flex-col").querySelector(".errore-cognome");

    event.target.classList.remove("border-red-600", "bg-red-100");
    errore.classList.add("invisible");


};

function resetColoriInputEta(event) {
    const errore = event.target.closest(".flex-col").querySelector(".errore-eta");

    event.target.classList.remove("border-red-600", "bg-red-100");
    errore.classList.add("invisible");


};