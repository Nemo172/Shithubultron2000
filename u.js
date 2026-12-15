   const inputNumero = document.getElementById("numeroInicial");
    const btnGerar = document.getElementById("btnGerar");
    const btnCopiar = document.getElementById("btnCopiar");
    const campoResultado = document.getElementById("resultado");

    const status = document.getElementById("status");

    function gerarLista() {
      let numeroAtual = Number(inputNumero.value) || 1;
      const limite = 2000;
      const separador = " ";

      let totalCaracteres = 0;
      const lista = [];

      while (true) {
        numeroAtual++;
        const textoNumero = String(numeroAtual);
        const tamanhoExtra = lista.length > 0 ? separador.length : 0;

        if (totalCaracteres + tamanhoExtra + textoNumero.length > limite) {
          break;
        }

        lista.push(textoNumero);
        totalCaracteres += tamanhoExtra + textoNumero.length;
      }

      const textoFinal = lista.join(separador);
      campoResultado.value = textoFinal;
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

    gerarLista()