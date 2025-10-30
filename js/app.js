

function comprar() {
  let qtd = parseInt(document.getElementById('qtd').value);
  let tipo = document.getElementById('tipo-ingresso');


  if(tipo.value == 'pista') {
    comprarPista(qtd);
  }

  if(tipo.value == 'superior') {
    comprarSuperior(qtd);
  }

  if(tipo.value == 'inferior') {
    comprarInferior(qtd);
  }


}

function comprarPista(qtd) {
  let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
  if(qtd > qtdPista) {
    alert('Quantidade indisponível para o tipo pista!');
  } else {
    qtdPista = qtdPista - qtd;
    document.getElementById('qtd-pista').textContent = qtdPista;
    alert('Compra realizada com sucesso!');
  }
}

function comprarSuperior(qtd) {
  let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);
  if(qtd > qtdSuperior) {
    alert('Quantidade indisponível para o tipo superior!');
  } else {
    qtdSuperior = qtdSuperior - qtd;
    document.getElementById('qtd-superior').textContent = qtdSuperior;
    alert('Compra realizada com sucesso!');
  }
}
