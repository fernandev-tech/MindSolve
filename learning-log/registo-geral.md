# Alguns registos

## Lógica aplicada para incrementar o ídice de perguntas receber novo objeto e atualizar o html

1. Verificar se existe uma próxima pergunta.
   
   Não podemos tentar aceder a uma posição que não existe no array.
2. Avançar o índice.
   
   currentQuestionIndex++
3. Obter o novo objeto.
   
   currentQuestion = questions[currentQuestionIndex]
4. Atualizar a interface.
   
   Mostrar o novo enunciado e criar as novas opções.
5. Limpar o estado anterior.
   
   Remover a seleção anterior, esconder o feedback e preparar os botões para uma nova resposta.

## Fórmula usada para calcular Pontuação do usuário

