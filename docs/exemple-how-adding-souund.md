# Exemplo de como adicionar som no JavaScript

Sim, dá para fazer e é bastante simples! Não precisa de conhecimentos avançados de programação. O próprio JavaScript já tem uma ferramenta nativa (new Audio()) que resolve isso em poucas linhas de código.

Você só precisa de ficheiros de áudio curtos (como .mp3 ou .wav) guardados na pasta do seu projeto e chamá-los no momento certo (ao clicar ou ao validar a resposta).


Passo a passo de como fazer


1. Estrutura de pastas
Tenha os seus ficheiros de som numa pasta organizada, por exemplo:

• index.html
• script.js
• sons/acerto.mp3
• sons/erro.mp3

2. O HTML (Os botões do Quiz)

Crie os botões normalmente. O CSS não interfere no som, apenas no visual.

```html
<h2>Qual é a capital de Angola?</h2>
<button onclick="verificarResposta('Luanda')">Luanda</button>
<button onclick="verificarResposta('Benguela')">Benguela</button>

<p id="feedback"></p>
```
3. O JavaScript (A lógica do som)

No seu ficheiro JS, você carrega os sons e usa o comando .play() quando a condição for verdadeira.

```js
// 1. Carregar os ficheiros de áudio
const somAcerto = new Audio('sons/acerto.mp3');
const somErro = new Audio('sons/erro.mp3');

function verificarResposta(escolha) {
  const feedback = document.getElementById('feedback');

  if (escolha === 'Luanda') {
    // 2. Tocar o som de acerto
    somAcerto.currentTime = 0; // Reinicia o som caso clique rápido
    somAcerto.play();
    
    feedback.innerText = "Resposta Certa! 🎉";
    feedback.style.color = "green";
  } else {
    // 3. Tocar o som de erro
    somErro.currentTime = 0;
    somErro.play();
    
    feedback.innerText = "Resposta Errada! ❌";
    feedback.style.color = "red";
  }
}
```


Dicas importantes para não ter erros

- Bloqueio dos navegadores: Os navegadores modernos (Chrome, Edge, Safari) bloqueiam sons que tentam tocar sozinhos assim que a página abre. Como no seu quiz o som só toca depois de um clique do utilizador, vai funcionar perfeitamente sem bloqueios.

- Onde baixar efeitos sonoros grátis: Pode procurar por termos como "correct answer sound effect" ou "wrong buzzer" em sites gratuitos como Pixabay (secção Sound Effects), Freesound ou Mixkit.

- Reiniciar o áudio (currentTime = 0): Colocar essa linha antes do .play() garante que, se o jogador clicar várias vezes seguidas num botão, o som toque de novo imediatamente sem ter de esperar o anterior acabar.
