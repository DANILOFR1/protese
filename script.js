/*
 * Lógica do jogo "Show do Dentão".
 * O jogo apresenta uma série de questões de múltipla escolha sobre prótese
 * dentária. Baseado no conteúdo fornecido pelos slides em PDF, cada
 * pergunta acompanha quatro alternativas, sendo apenas uma correta.
 */

// Lista de perguntas e respostas. Cada objeto contém:
// - question: enunciado da pergunta
// - options: array de alternativas. Cada alternativa é um objeto
//   { text: 'texto da alternativa', correct: boolean }
const questions = [
  {
    // Definição de dentística segundo Nocchi (2007)
    question:
      'Como a dentística é definida de acordo com Nocchi (2007)?',
    options: [
      {
        text: 'É a especialidade da odontologia que estuda e aplica de forma integrada o diagnóstico, o tratamento e o prognóstico dental.',
        correct: true,
      },
      {
        text: 'É uma área da odontologia dedicada apenas à estética facial, sem considerar função.',
        correct: false,
      },
      {
        text: 'É o estudo exclusivo das raízes dentárias e dos ligamentos periodontais.',
        correct: false,
      },
      {
        text: 'É a especialidade médica que trata de problemas ósseos e musculares.',
        correct: false,
      },
    ],
  },
  {
    // Objetivo principal da prótese dentária
    question:
      'Qual é o objetivo principal da prótese dentária?',
    options: [
      {
        text: 'Reconstruir e substituir elementos dentais perdidos, restabelecendo função, saúde e estética oral.',
        correct: true,
      },
      {
        text: 'Corrigir apenas problemas estéticos sem restabelecer função.',
        correct: false,
      },
      {
        text: 'Realizar tratamentos ortodônticos complexos.',
        correct: false,
      },
      {
        text: 'Substituir ossos maxilares por implantes metálicos.',
        correct: false,
      },
    ],
  },
  {
    // Tipos de tratamentos em dentística restauradora
    question:
      'Quais são os tipos de tratamentos citados em dentística restauradora?',
    options: [
      {
        text: 'Direta, indireta, Inlay, Onlay e restauração.',
        correct: true,
      },
      {
        text: 'Ortodontia, periodontia, implantes e cirurgia.',
        correct: false,
      },
      {
        text: 'Clareamento dental, facetas e lentes de contato.',
        correct: false,
      },
      {
        text: 'Profilaxia, exodontia, ortopedia e anestesia.',
        correct: false,
      },
    ],
  },
  {
    // Foco da dentística estética
    question:
      'Qual é o foco da dentística estética?',
    options: [
      {
        text: 'Tratar questões relacionadas à aparência dos dentes, como clareamento dental, lentes de contato e facetas.',
        correct: true,
      },
      {
        text: 'Executar cirurgias de remodelação óssea e gengival.',
        correct: false,
      },
      {
        text: 'Realizar restaurações diretas em resina composta.',
        correct: false,
      },
      {
        text: 'Substituir todos os dentes por próteses totais.',
        correct: false,
      },
    ],
  },
  {
    // Definição de facetas dentárias
    question: 'O que são facetas dentárias?',
    options: [
      {
        text: 'Lâminas finas que recobrem a parte frontal dos dentes e podem ser de resina composta ou porcelana.',
        correct: true,
      },
      {
        text: 'Estruturas metálicas que substituem completamente a coroa dental.',
        correct: false,
      },
      {
        text: 'Componentes usados apenas em implantes osseointegrados.',
        correct: false,
      },
      {
        text: 'Placas acrílicas utilizadas para proteger a gengiva durante cirurgias.',
        correct: false,
      },
    ],
  },
  {
    // Tipos de facetas dentárias
    question: 'Quais são os tipos de facetas apresentados?',
    options: [
      {
        text: 'Facetas de resina composta (direta), facetas de cerâmica/porcelana, facetas ultrafinas (lentes de contato dental) e facetas indiretas em resina.',
        correct: true,
      },
      {
        text: 'Facetas de metal, facetas de acrílico e facetas de silicone.',
        correct: false,
      },
      {
        text: 'Facetas provisórias, facetas temporárias e facetas flexíveis.',
        correct: false,
      },
      {
        text: 'Facetas de cerâmica, coroas totais e próteses parciais removíveis.',
        correct: false,
      },
    ],
  },
  {
    // Etapas do protocolo clínico em prótese
    question: 'Qual das etapas a seguir faz parte do protocolo clínico para prótese?',
    options: [
      {
        text: 'Anamnese, exame clínico intra e extraoral, diagnósticos e plano de tratamento, preparo dos dentes pilares, moldagem/escaneamento, prova da prótese, ajustes oclusais e estéticos, cimentação e acompanhamento.',
        correct: true,
      },
      {
        text: 'Extração de todos os dentes, colocação imediata de implantes e entrega de prótese definitiva no mesmo dia.',
        correct: false,
      },
      {
        text: 'Apenas exame radiográfico e entrega de prótese provisória.',
        correct: false,
      },
      {
        text: 'Esterilização de instrumentos e autoclave dos materiais.',
        correct: false,
      },
    ],
  },
  {
    // Condição clínica de paciente em um caso de reabilitação com prótese total
    question:
      'Em um relato de caso clínico de reabilitação com prótese total, qual era a condição da paciente?',
    options: [
      {
        text: 'Paciente edêntula de 82 anos com instabilidade na prótese inferior.',
        correct: true,
      },
      {
        text: 'Paciente jovem com necessidades ortodônticas.',
        correct: false,
      },
      {
        text: 'Paciente com lesões cariosas múltiplas em dentes posteriores.',
        correct: false,
      },
      {
        text: 'Paciente com fraturas múltiplas na mandíbula.',
        correct: false,
      },
    ],
  },
  {
    // Motivo pelo qual as facetas são consideradas uma alternativa eficaz na prótese
    question:
      'Por que as facetas são consideradas uma alternativa eficaz na prótese odontológica?',
    options: [
      {
        text: 'Porque unem estética, função e preservação do dente, corrigindo imperfeições de forma minimamente invasiva e proporcionando um sorriso harmônico.',
        correct: true,
      },
      {
        text: 'Porque são mais baratas que restaurações temporárias.',
        correct: false,
      },
      {
        text: 'Porque duram eternamente sem necessidade de acompanhamento clínico.',
        correct: false,
      },
      {
        text: 'Porque substituem completamente as coroas naturais por próteses metálicas.',
        correct: false,
      },
    ],
  },
  {
    // Exemplos de indicações para facetas dentárias
    question:
      'Quais são exemplos de indicações para facetas dentárias?',
    options: [
      {
        text: 'Dentes manchados ou escurecidos, diastemas, dentes desgastados ou fraturados e pequenas alterações de forma e tamanho.',
        correct: true,
      },
      {
        text: 'Fraturas da mandíbula e da maxila.',
        correct: false,
      },
      {
        text: 'Processos inflamatórios severos na gengiva.',
        correct: false,
      },
      {
        text: 'Necessidade de extrações múltiplas.',
        correct: false,
      },
    ],
  },
];

let currentQuestionIndex = 0;
let score = 0;

// Valores de prêmios inspirados no Show do Milhão. O primeiro valor
// corresponde à última pergunta, por isso o placar será preenchido
// de baixo para cima (o jogador sobe na escada de prêmios).
const prizeValues = [
  1000,
  5000,
  10000,
  50000,
  100000,
  250000,
  500000,
  750000,
  900000,
  1000000,
];

// Referência aos elementos da interface
const startScreen = document.getElementById('start-screen');
const quizContainer = document.getElementById('quiz-container');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-button');
const restartButton = document.getElementById('restart-button');
const nextButton = document.getElementById('next-button');
const questionNumberSpan = document.getElementById('question-number');
const totalQuestionsSpan = document.getElementById('total-questions');
const currentScoreSpan = document.getElementById('current-score');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const finalMessage = document.getElementById('final-message');
const prizeListElement = document.getElementById('prize-list');

// Referência ao botão de eliminação
const eliminationButton = document.getElementById('eliminate-button');

// Número de eliminações disponíveis por pergunta
let eliminationCount = 2;

// Inicializa o placar de prêmios no DOM
function initPrizeBoard() {
  // Remove itens existentes se houver
  prizeListElement.innerHTML = '';
  prizeValues.forEach((value, index) => {
    const li = document.createElement('li');
    // Exibe valores formatados como moeda brasileira
    li.textContent = `R$ ${value.toLocaleString('pt-BR')}`;
    // Armazena o índice para referência
    li.dataset.index = index;
    prizeListElement.appendChild(li);
  });
  updatePrizeBoardHighlight();
}

// Destaca o nível de prêmio atual com base no índice da pergunta
function updatePrizeBoardHighlight() {
  const items = prizeListElement.querySelectorAll('li');
  items.forEach((item) => {
    item.classList.remove('active');
  });
  // O nível ativo corresponde ao índice da pergunta atual (0 = menor prêmio).
  const activeIndex = currentQuestionIndex;
  const activeItem = prizeListElement.querySelector(
    `li[data-index="${activeIndex}"]`
  );
  if (activeItem) {
    activeItem.classList.add('active');
  }
}

// Web Audio API para sons de resposta
let audioContext;
function playTone({ frequency = 440, duration = 0.3, type = 'sine' }) {
  try {
    // Cria context se ainda não existir
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.start();
    // Encerra o som após o tempo definido
    setTimeout(() => {
      oscillator.stop();
    }, duration * 1000);
  } catch (e) {
    // Se o navegador não suportar a API, ignora
    console.warn('Web Audio API não suportado:', e);
  }
}

function playCorrectSound() {
  // Tom agudo curto
  playTone({ frequency: 880, duration: 0.35, type: 'triangle' });
}

function playWrongSound() {
  // Tom grave com forma de onda serrilhada para soar como buzzer
  playTone({ frequency: 200, duration: 0.6, type: 'sawtooth' });
}

function playNextSound() {
  // Tom médio suave
  playTone({ frequency: 440, duration: 0.25, type: 'square' });
}

// Elimina aleatoriamente uma alternativa incorreta
function eliminateOption() {
  // Lista de botões de opções ainda visíveis
  const buttons = Array.from(optionsContainer.children);
  // Filtra alternativas incorretas que ainda estão exibidas
  const incorrectButtons = buttons.filter(
    (btn) => btn.dataset.correct === 'false' && btn.style.display !== 'none'
  );
  if (incorrectButtons.length > 0) {
    const index = Math.floor(Math.random() * incorrectButtons.length);
    const buttonToRemove = incorrectButtons[index];
    // Oculta a alternativa eliminada
    buttonToRemove.style.display = 'none';
  }
}

// Embaralha elementos de um array in‑place usando o algoritmo de Fisher–Yates
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Inicializa o total de perguntas
totalQuestionsSpan.textContent = questions.length;
// Inicializa o placar
initPrizeBoard();

// Evento de eliminação de alternativas
eliminationButton.addEventListener('click', () => {
  // Permite usar a eliminação apenas se ainda houver tentativas
  if (eliminationCount > 0 && !eliminationButton.disabled) {
    eliminateOption();
    eliminationCount--;
    eliminationButton.textContent = `Eliminar alternativa (${eliminationCount})`;
    if (eliminationCount <= 0) {
      eliminationButton.disabled = true;
    }
  }
});

// Inicia o jogo ao clicar no botão inicial
startButton.addEventListener('click', () => {
  startScreen.classList.remove('active');
  quizContainer.classList.add('active');
  currentQuestionIndex = 0;
  score = 0;
  currentScoreSpan.textContent = score;
  // Atualiza o placar para o início
  updatePrizeBoardHighlight();
  showQuestion();
});

// Reiniciar jogo no final
if (restartButton) {
  restartButton.addEventListener('click', () => {
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
  });
}

// Exibe a pergunta atual e as opções
function showQuestion() {
  // Atualiza número da pergunta
  questionNumberSpan.textContent = currentQuestionIndex + 1;
  // Limpa opções anteriores
  optionsContainer.innerHTML = '';
  // Habilita ou desabilita o botão próximo
  nextButton.disabled = true;
  // Obtém a pergunta atual
  const currentQuestion = questions[currentQuestionIndex];
  questionText.textContent = currentQuestion.question;
  // Copia e embaralha as alternativas para que a posição da resposta correta varie
  const shuffledOptions = currentQuestion.options.slice();
  shuffleArray(shuffledOptions);
  shuffledOptions.forEach((option) => {
    const button = document.createElement('button');
    button.classList.add('option-button');
    button.textContent = option.text;
    button.dataset.correct = option.correct;
    button.addEventListener('click', selectOption);
    optionsContainer.appendChild(button);
  });

  // Reinicia a contagem de eliminações e estado do botão
  eliminationCount = 2;
  if (eliminationButton) {
    eliminationButton.disabled = false;
    eliminationButton.textContent = `Eliminar alternativa (${eliminationCount})`;
  }
}

// Trata a seleção de uma alternativa
function selectOption(event) {
  const selectedButton = event.currentTarget;
  const isCorrect = selectedButton.dataset.correct === 'true';
  // Marca a opção selecionada e desativa cliques subsequentes
  Array.from(optionsContainer.children).forEach((button) => {
    button.removeEventListener('click', selectOption);
    // Aplica estilos de acordo com a correção
    const correct = button.dataset.correct === 'true';
    if (correct) {
      button.classList.add('correct');
    }
    if (button === selectedButton && !correct) {
      button.classList.add('incorrect');
    }
  });
  // Atualiza pontuação
  if (isCorrect) {
    score++;
    currentScoreSpan.textContent = score;
    playCorrectSound();
    // Desabilita eliminação após responder corretamente
    if (eliminationButton) {
      eliminationButton.disabled = true;
    }
  }
  else {
    playWrongSound();
    // Se errar, encerra o jogo imediatamente após exibir o feedback
    // Desabilita botão de próxima pergunta para evitar continuidade
    nextButton.disabled = true;
    // Desabilita eliminação após responder incorretamente
    if (eliminationButton) {
      eliminationButton.disabled = true;
    }
    // Aguarda um curto intervalo para permitir que o som seja ouvido
    setTimeout(() => {
      showResults();
    }, 600);
    return;
  }
  // Habilita botão de próxima pergunta
  nextButton.disabled = false;
}

// Avança para a próxima pergunta ou encerra o jogo
nextButton.addEventListener('click', () => {
  // Som ao avançar
  playNextSound();
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
  updatePrizeBoardHighlight();
});

// Exibe a tela de resultados
function showResults() {
  quizContainer.classList.remove('active');
  resultScreen.classList.add('active');
  const total = questions.length;
  const percentage = Math.round((score / total) * 100);
  // Calcula prêmio conquistado de acordo com a pontuação
  let prizeEarned = 0;
  if (score > 0) {
    prizeEarned = prizeValues[score - 1];
  }
  const prizeText = prizeEarned > 0 ? `Prêmio conquistado: R$ ${prizeEarned.toLocaleString('pt-BR')}.` : 'Infelizmente você não conquistou nenhum prêmio.';
  finalMessage.textContent = `Você acertou ${score} de ${total} perguntas (aproveitamento de ${percentage}%).\n${prizeText}`;
}