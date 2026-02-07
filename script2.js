const totaleNumeroBiglietti = document.getElementById("totale_numero_biglietti");
const biglietto = document.getElementById("biglietto");





let n = 1;

totaleNumeroBiglietti.innerHTML = n;
if (n === 1) {

    generaBiglietto();

}

function generaBiglietto() {
    const nuovoBiglietto = document.createElement("div");

    nuovoBiglietto.className = "biglietto relative border-2 rounded-lg px-18 py-10 flex justify-center gap-6 items-start ";

    nuovoBiglietto.innerHTML = `


        <button class="btn-elimina-biglietto absolute right-3 top-3 text-white text-xl cursor-pointer rounded-lg bg-gray-700 hover:bg-gray-900 active:bg-gray-700 w-10 aspect-square">
        X
        </button>

        <p class="numero_biglietto absolute left-3 top-3 text-white text-xl flex justify-center items-center rounded-lg bg-gray-700 w-10 aspect-square">${n}</p>


        <div class="flex flex-col w-1/2 gap-2">

            <div class="flex flex-col">

                <div class="flex">

                    <label for="nome_${n}" class="w-20">Nome</label>
                    <input oninput="" id="nome_${n}" name="nome" type="text" class="nome rounded-lg border-2 px-1">

                </div>

                <p class="errore-nome hidden text-red-600 text-sm">Inserisci un nome valido</p>

            </div>

            <div class="flex flex-col">

                <div class="flex">

                    <label for="cognome_${n}" class="w-20">Cognome</label>
                    <input oninput="" id="cognome_${n}" name="cognome" type="text" class="cognome rounded-lg border-2 px-1">

                </div>

                <p class="errore-cognome hidden text-red-600 text-sm ">Inserisci un cognome valido</p>

            </div>

        </div>

        <div class="contenitore-eta-prezzo flex flex-col w-1/2 gap-2">

            <div class="flex flex-col">

                <div class="flex">
                
                    <label for="eta_${n}" class="w-20">Età </label>
                    <input oninput="" id="eta_${n}" name="eta" type="number" min="1" class="eta rounded-lg border-2 px-1">

                </div>

                <p class="errore-eta hidden text-red-600 text-sm ">Inserisci un'età valida</p>

            </div>

            <div class="flex">

                <p class="flex"> <span class="w-20 h-7">Prezzo: </span> <span class="prezzo"></span></p>
            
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

function rimuoviUltimoBiglietto() {

    const ultimoBigliettoDaRimuovere = biglietto.children;

    if (ultimoBigliettoDaRimuovere) {

        ultimo.remove()
          
    };


};

function diminuisci() {

    if (n > 1) {

        n--;

        totaleNumeroBiglietti.innerHTML = n;

        rimuoviUltimoBiglietto();

    };

};