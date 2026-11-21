# Entendendo root e variáveis do /css/style.css

# :root

:root
O :root é um seletor CSS que representa a raiz do documento HTML. Num documento HTML, ele corresponde ao elemento <html>.

É nele que estamos a declarar as nossas variáveis para que possam ser utilizadas em praticamente qualquer parte da página.

## Significado de cada variável

### Background — Fundo

```css
--color-background: #111827;
```

Background
Cor principal do fundo da aplicação.

Background significa fundo.

É a cor que será utilizada como base para o ambiente geral da aplicação, atrás dos cartões, botões e conteúdos.

No MindSolve, será o fundo escuro azul-marinho.

Exemplo de utilização:

```css
body {
  background-color: var(--color-background);
}
```

### Surface — Superfície

```css
--color-surface: #1c2336;
```

**Surface**
Superfícies que se destacam do fundo.

**Surface** significa superfície.

Usaremos esta cor em elementos que precisam de se destacar do fundo, mas sem parecer que estão muito elevados.

Por exemplo:
- Cartões de perguntas.
- Áreas que agrupam conteúdo.
- Containers.
- Elementos que organizam informações.

Exemplo:

```css
.quiz-card {
  background-color: var(--color-surface);
}
```

### Surface Elevated — Superfície elevada

```css
--color-surface-elevated: #29334b;
```
**Surface Elevated**
Uma superfície com maior destaque visual.

**Elevated** significa elevado.

É uma superfície que visualmente parece estar num nível acima da superfície normal.

Enquanto surface será usado para os cartões ou áreas principais, surface-elevated poderá ser usado em elementos internos que precisam de mais destaque.

Por exemplo:
- Uma alternativa selecionada.
- Um elemento que ganha destaque ao passar o cursor.
- Um pequeno painel dentro de um cartão.
- Um elemento interativo que precisa de contraste adicional.

```css
.answer-option:hover {
  background-color: var(--color-surface-elevated);
}
```

### Primary — Cor primária

```css
--color-primary: #8170f5;
```

**Primary**
A cor principal de ação e identidade.

Primary significa primário.

É a nossa cor de ação principal, aquela que queremos que o utilizador reconheça e associe às ações mais importantes do aplicativo.

No MindSolve, será o nosso roxo.

Usaremos principalmente em:
- Botão de iniciar quiz.
- Botão de avançar.
- Elementos interativos importantes.
- Alguns detalhes visuais da identidade.

```css
.start-btn {
  background-color: var(--color-primary);
}
```
### Accent — Cor de destaque

```css
--color-accent: #a99bff;
```
Accent
Uma cor complementar para realçar detalhes.

Accent significa destaque ou acento visual.

Esta cor complementa a cor primária. Não precisa de ser utilizada em todas as ações; podemos reservá-la para pequenos detalhes que ajudam a dar personalidade ao design.

Por exemplo:
- Detalhes do logótipo.
- Elementos decorativos.
- Destaques em textos.
- Pequenos indicadores visuais.
A diferença é que primary será a cor principal das ações, enquanto accent será uma cor complementar para dar mais riqueza ao design.

### Text — Texto

```css
--color-text: #e6eaf2;
```

Text
Cor principal dos textos.

Esta será a cor padrão para os textos que precisam de ser claramente legíveis sobre o fundo escuro.

Usaremos em:
- Títulos.
- Perguntas.
- Texto principal.
- Alternativas.
- Informações importantes.

```css
body {
  color: var(--color-text);
} 
```

### Text Muted — Texto secundário

```css
--color-text-muted: #98a2b8;
```

**Text Muted**
Texto com menor destaque visual.

**Muted** significa atenuado, suave ou menos destacado.

Esta cor serve para textos que são importantes, mas não precisam de chamar tanta atenção como o texto principal.

Por exemplo:
- Descrições.
- Instruções.
- Indicadores de progresso.
- Textos auxiliares.
- Informações secundárias.
A ideia é criar hierarquia visual: nem todo o texto precisa de ter o mesmo nível de destaque.

### Border — Borda

Border
Cor utilizada nas bordas.

Utilizaremos esta cor para delimitar alguns elementos, sem precisar de recorrer a bordas demasiado fortes.

Por exemplo:
- Bordas de cartões.
- Limites de botões.
- Separadores.
- Contornos de alternativas.

```css

.quiz-card {
  border: 1px solid var(--color-border);
}
```

### Success — Sucesso

```css
--color-success: #35c98a;
```
**Success**
Indica uma ação ou resultado positivo.

Success significa sucesso.

Será utilizada para indicar que o utilizador acertou numa resposta ou que alguma ação foi concluída com sucesso.

Por exemplo, quando o utilizador escolher a resposta correta:
- A alternativa poderá ficar verde.
- Poderemos mostrar uma mensagem de acerto.
- O feedback visual ajudará a identificar o resultado.

### Error — Erro

```css
--color-error: #f07178;
```

Error
Indica uma resposta incorreta ou erro.

Error significa erro.

Será utilizada quando o utilizador escolher uma resposta incorreta.

Por exemplo:
- A alternativa errada poderá ficar vermelha.
- Podemos apresentar uma mensagem indicando que a resposta não está correta.
O importante é que o utilizador consiga distinguir visualmente o erro do acerto.

