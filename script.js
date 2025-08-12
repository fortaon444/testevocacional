function calcularResultado() {
  var respostas = {
    A: 0,
    B: 0,
    C: 0,
    D: 0
  };

  var perguntas = [
    'quest1', 'quest2', 'quest3', 'quest4', 'quest5', 
    'quest6', 'quest7', 'quest8', 'quest9', 'quest10',
    'quest11', 'quest12', 'quest13', 'quest14', 'quest15',
    'quest16', 'quest17', 'quest18', 'quest19'
  ];

  perguntas.forEach(function(id) {
    var respostaSelecionada = document.getElementById(id).value;
    if (respostaSelecionada) {
      respostas[respostaSelecionada]++;
    }
  });

  var maiorPontuacao = '';
  var maiorPontuacaoContagem = 0;

  for (var chave in respostas) {
    if (respostas[chave] > maiorPontuacaoContagem) {
      maiorPontuacaoContagem = respostas[chave];
      maiorPontuacao = chave;
    }
  }

  var jogador;
  var imagem;

  switch(maiorPontuacao) {
    case 'A':
      jogador = "Kanneman";
      imagem = "https://www.rbsdirect.com.br/filestore/3/7/1/7/6/2/4_324f0a915cdfe10/4267173_e70ee89eddb2632.jpg?version=1575255600";
      break;
    case 'B':
      jogador = "Luan";
      imagem = "https://www.rbsdirect.com.br/imagesrc/23942327.jpg?w=700";
      break;
    case 'C':
      jogador = "Geromel";
      imagem = "https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2024/06/geromel_gremio-e1719353539350.png?w=805";
      break;
    case 'D':
      jogador = "Martin Braithwaite";
      imagem = "https://s2-ge.glbimg.com/GCPPIAQ_pMn560Z2qDDaeX6WBp4=/0x0:2480x1654/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_bc8228b6673f488aa253bbcb03c80ec5/internal_photos/bs/2025/q/A/8s8es7TXOT4pKaZSyx0g/54315872379-1fb705dbd1-o.jpg";
      break;
  }
  document.getElementById('nomeJogador').innerText = jogador;
  document.getElementById('fotoJogador').src = imagem;
  document.getElementById('resultado').style.display = 'block';
}
