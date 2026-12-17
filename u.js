const inputNumero = document.getElementById("numeroInicial");
const btnGerar = document.getElementById("btnGerar");
const btnCopiar = document.getElementById("btnCopiar");
const btnUltimoNumero = document.getElementById("btnUltimoNumero");
const campoResultado = document.getElementById("resultado");
const status = document.getElementById("status");

function gerarLista() {
  let numeroAtual = Number(inputNumero.value) || 1;
  const limiteItens = 30;
  const separador = " ";
  const lista = [];

  while (lista.length < limiteItens) {
    numeroAtual++;
    lista.push(String(numeroAtual));
  }

  campoResultado.value = lista.join(separador);
  status.textContent = "";
}

btnGerar.addEventListener("click", gerarLista);

btnCopiar.addEventListener("click", async () => {
  if (!campoResultado.value) return;

  try {
    await navigator.clipboard.writeText(campoResultado.value);
    status.textContent = "Copiado!";
  } catch (erro) {
    campoResultado.select();
    document.execCommand("copy");
    status.textContent = "Copiado!";
  }
});

btnUltimoNumero.addEventListener("click", () => {
  const texto = campoResultado.value.trim();
  if (!texto) {
    status.textContent = "Lista vazia!";
    return;
  }

  const partes = texto.split(/\s+/);
  const ultimo = partes[partes.length - 1];
  const numero = Number(ultimo);

  if (Number.isNaN(numero)) {
    status.textContent = "Último item não é um número";
    return;
  }

  inputNumero.value = numero;
});

gerarLista();