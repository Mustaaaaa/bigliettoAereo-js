class Persona {
  constructor(nome, cognome, eta) {
    this.nome = nome;
    this.cognome = cognome;
    this.eta = parseInt(eta);
  }

  getPrezzo() {
    if (isNaN(this.eta) || this.eta < 1) {
      return 0;
    }
    return this.eta < 18 ? 10 : 20;
  }

  inputValido() {
    const regex = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,}$/;
    return regex.test(this.nome.trim()) && regex.test(this.cognome.trim());
  }
}

let listaPersone = [];

const totaleNumeroBiglietti = document.getElementById(
  "totale_numero_biglietti",
);
const biglietto = document.getElementById("biglietto");
const prezzoTotale = document.getElementById("prezzo_totale");

listaPersone.push(new Persona("", "", ""));
generaBiglietto();
aggiornaContatore();

function generaBiglietto() {
  biglietto.innerHTML = "";

  listaPersone.forEach((persona, index) => {
    const div = document.createElement("div");
    div.className =
      "biglietto relative border-2 rounded-lg px-18 py-10 flex justify-center gap-6 items-start";

    div.innerHTML = `
            <button onclick="rimuoviPersona(${index})" 
                class="btn-elimina-biglietto absolute right-3 top-3 text-white text-xl cursor-pointer rounded-lg bg-gray-700 hover:bg-gray-900 active:bg-gray-700 w-10 aspect-square">
                X
            </button>

            <p class="numero_biglietto absolute left-3 top-3 text-white text-xl flex justify-center items-center rounded-lg bg-gray-700 w-10 aspect-square">
                ${index + 1}
            </p>

            <div class="flex flex-col w-1/2 gap-2">

                <div class="flex flex-col">
                    <div class="flex">
                        <label class="w-20">Nome</label>
                        <input 
                            type="text"
                            value="${persona.nome}"
                            oninput="aggiornaCampo(${index}, 'nome', this.value), resetErrore(this)"
                            class="nome rounded-lg border-2 px-1">
                    </div>
                    <p class="errore-nome hidden text-red-600 text-sm">Inserisci un nome valido</p>
                </div>

                <div class="flex flex-col">
                    <div class="flex">
                        <label class="w-20">Cognome</label>
                        <input 
                            type="text"
                            value="${persona.cognome}"
                            oninput="aggiornaCampo(${index}, 'cognome', this.value),    resetErrore(this)"
                            class="cognome rounded-lg border-2 px-1">
                    </div>
                    <p class="errore-cognome hidden text-red-600 text-sm">Inserisci un cognome valido</p>
                </div>

            </div>

            <div class="contenitore-eta-prezzo flex flex-col w-1/2 gap-2">

                <div class="flex flex-col">
                    <div class="flex">
                        <label class="w-20">Età</label>
                        <input 
                            type="number"
                            min="1"
                            value="${persona.eta || ""}"
                            oninput="aggiornaCampo(${index}, 'eta', this.value),     resetErrore(this)"
                            class="eta rounded-lg border-2 px-1">
                    </div>
                    <p class="errore-eta hidden text-red-600 text-sm">Inserisci un'età valida(1 - 120)</p>
                </div>

                <div class="flex">
                    <p class="flex">
                        <span class="w-20 h-7">Prezzo:</span> 
                        <span class="prezzo">${persona.getPrezzo()}€</span>
                    </p>
                </div>

            </div>
        `;

    biglietto.appendChild(div);
  });

  aggiornaContatore();
  aggiornaTotale();
}

function aggiornaCampo(index, campo, valore) {
  if (campo === "eta") {
    listaPersone[index].eta = valore === "" ? NaN : parseInt(valore);
  } else {
    listaPersone[index][campo] = valore;
  }

  const sezioneBiglietto = biglietto.children[index];
  const prezzo = listaPersone[index].getPrezzo();
  sezioneBiglietto.querySelector(".prezzo").textContent = prezzo + "€";

  aggiornaTotale();
  console.clear();

  console.log("Lista persone aggiornata:");
  listaPersone.forEach((p, i) => {
    console.log(
      "#" +
        (i + 1) +
        " Nome: " +
        p.nome +
        ", Cognome: " +
        p.cognome +
        ", Età: " +
        p.eta +
        ", Prezzo: " +
        p.getPrezzo() +
        "€",
    );
  });
}

function btnAggiungiPersona() {
  listaPersone.push(new Persona("", "", ""));
  generaBiglietto();
}

function btnRimuoviPersona() {
  if (listaPersone.length > 1) {
    listaPersone.pop();
    generaBiglietto();
  } else {
    alert("stop");
  }
}

function rimuoviPersona(index) {
  if (listaPersone.length > 1) {
    listaPersone.splice(index, 1);
    generaBiglietto();
  } else {
    alert("stop");
  }
}

function aggiornaTotale() {
  let totale = 0;
  listaPersone.forEach((p) => (totale += p.getPrezzo()));
  prezzoTotale.textContent = totale + "€";
}

function aggiornaContatore() {
  totaleNumeroBiglietti.textContent = listaPersone.length;
}

function validazioneDati() {
  let valido = true;

  document.querySelectorAll(".biglietto").forEach((biglietto) => {
    const nomeInput = biglietto.querySelector(".nome");
    const cognomeInput = biglietto.querySelector(".cognome");
    const etaInput = biglietto.querySelector(".eta");

    const persona = new Persona(
      nomeInput.value,
      cognomeInput.value,
      etaInput.value,
    );

    nomeInput.classList.remove("bg-red-100", "border-red-700");
    cognomeInput.classList.remove("bg-red-100", "border-red-700");
    etaInput.classList.remove("bg-red-100", "border-red-700");

    biglietto.querySelector(".errore-nome").classList.add("hidden");
    biglietto.querySelector(".errore-cognome").classList.add("hidden");
    biglietto.querySelector(".errore-eta").classList.add("hidden");

    if (!persona.inputValido()) {
      valido = false;

      if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,}$/.test(persona.nome.trim())) {
        nomeInput.classList.add("bg-red-100", "border-red-700");
        biglietto.querySelector(".errore-nome").classList.remove("hidden");
      }

      if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,}$/.test(persona.cognome.trim())) {
        cognomeInput.classList.add("bg-red-100", "border-red-700");
        biglietto.querySelector(".errore-cognome").classList.remove("hidden");
      }

      if (isNaN(persona.eta) || persona.eta < 1 || persona.eta > 120) {
        etaInput.classList.add("bg-red-100", "border-red-700");
        biglietto.querySelector(".errore-eta").classList.remove("hidden");
      }
    }
  });

  return valido;
}

function btnInvioConfermaAcquistoBiglietti() {
  const bannerConfermaAcquisto = document.getElementById(
    "banner_conferma_acquisto_biglietti",
  );

  const generaBannerConfermaAcquisto = document.createElement("div");

  bannerConfermaAcquisto.innerHTML = `
    <div class="h-[60%] w-[50%] bg-white rounded-lg flex justify-center items-center">
        <div class="relative border-2 w-[90%] h-[85%] rounded-lg flex justify-center items-center">

            <button onclick="btnChiusuraConfermaAcquistoBiglietti()"
                class="absolute top-4 right-4 text-white text-2xl cursor-pointer border-2 rounded-lg bg-gray-700 hover:bg-gray-900 active:bg-gray-700 w-10 aspect-square">

                X

            </button>

            <p class="text-3xl font-bold">Acquisto biglietti confermato </p>

            <div class="flex justify-center items-center ml-2 bg-green-600 rounded-full w-11 aspect-square">

                <i class="fa-solid fa-check text-3xl text-white"></i>

            </div>

        </div>
    </div>


    `;
  if (!validazioneDati()) return;

  bannerConfermaAcquisto.appendChild(generaBannerConfermaAcquisto);
  document
    .getElementById("banner_conferma_acquisto_biglietti")
    .classList.remove("hidden");
}

function btnChiusuraConfermaAcquistoBiglietti() {
  location.reload();
}

function resetErrore(input) {
  input.classList.remove("bg-red-100", "border-red-700");
  const errore = input.parentElement.parentElement.querySelector("p");
  if (errore) errore.classList.add("hidden");
}

