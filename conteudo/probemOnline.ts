/**
 * Palestra on-line para a Probem (/palcoprobemonline, Teams): a versão
 * Probem reescrita para tela pequena e chat.
 *
 * FOCO: a história de Davi, Roberto e Lia é o fio condutor — cada bloco abre
 * com uma cena e fecha numa frase de efeito. Um slide, uma ideia; títulos
 * curtos, destaques de uma linha; o detalhe fica na nota do apresentador.
 * As ilustrações voltam como eco da história em slides de frase.
 *
 * Os slides vêm do roteiro geral (blocos.ts) pelo id — inclusive os da
 * história, para manter o aviso de personagens fictícios no 1.5. As regras
 * são as mesmas: sem susto, PSA com decisão compartilhada e divergência dita
 * (na nota), fonte em todo dado, benefícios genéricos, comunicação segura com
 * CVV 188. Citações levam autor e obra no próprio slide.
 */

import { BLOCOS, type Bloco, type Slide } from "./blocos";
import { KIT_PROBEM_ONLINE } from "./probem";
import type { KitPalco } from "./kit";
import { PENSAMENTOS } from "./saude";

const TODOS = BLOCOS.flatMap((b) => b.slides);

/** Um slide do roteiro geral, com o que for preciso trocar. */
function de(id: string, troca: Partial<Slide> = {}): Slide {
  const s = TODOS.find((x) => x.id === id);
  if (!s) throw new Error(`Slide ${id} não existe na palestra`);
  return { ...s, ...troca };
}

export const BLOCOS_PROBEM_ONLINE: Bloco[] = [
  {
    id: "abertura",
    numero: 1,
    titulo: "Abertura",
    curto: "Abertura",
    duracaoMin: 6,
    slides: [
      de("1.1", { destaque: "Saúde do homem, da revisão à conversa." }),
      de("1.2"),
      de("1.3", {
        notaApresentador:
          "Chat nas duas: 'escreva quando é a próxima revisão do carro' — espere as respostas — 'e a sua última consulta?'. Leia algumas em voz alta, com humor: 'o carro está em dia'. É o gancho da palestra inteira.",
      }),
      de("1.5", {
        historia: {
          capitulo: "inicio",
          quando: "Segunda, 7h40",
          cena: "Davi marca a revisão do carro. No celular, um lembrete de dois anos atrás: “consulta de rotina”.",
          falas: [{ quem: "davi", texto: "Depois eu vejo." }],
        },
        notaApresentador:
          "Personagens fictícios. Pergunte no chat: 'alguém aí conhece um Davi?'. Leia dois ou três nomes, se aparecerem. Não precisa de resposta.",
      }),
      de("1.4", {
        destaque: "Adiar é padrão. Padrão se muda.",
        notaApresentador:
          "Não é para assustar: é para mostrar que o 'depois eu vejo' do Davi é de muita gente. Os dois de baixo mostram que a diferença não é só violência entre jovens: continua depois dos 60, quando pesam as doenças que dá para cuidar cedo. IBGE 2024.",
      }),
      {
        id: "o.seneca",
        tipo: "frase",
        titulo: "Enquanto adiamos, a vida passa.",
        destaque: "Sêneca, Cartas a Lucílio",
        imagem: "/historia/davi-1.jpg",
        alt: "Ilustração: Davi no escritório, olhando o celular com um meio sorriso cansado, o polegar descartando uma notificação.",
        notaApresentador:
          "Há quase 2.000 anos. Em latim: 'Dum differtur, vita transcurrit' (carta 1). O Davi não inventou o adiamento: ele é antigo. Ponte: 'hoje a gente vai ver por que adia — e como destravar'.",
      },
      {
        id: "o.leva",
        tipo: "lista",
        sobre: "Hoje, em 50 minutos",
        titulo: "Você sai daqui com:",
        icones: ["painel", "conversa", "agenda"],
        itens: ["Os números do seu painel", "Uma frase para quebrar o silêncio", "A sua revisão decidida"],
        destaque: "No fim, a gente volta aqui.",
        notaApresentador:
          "O contrato: não é aula de medicina, é sobre por que a gente adia. Prometa voltar a este slide no fim, quando cada um escreve o seu compromisso.",
      },
    ],
  },
  {
    id: "painel",
    numero: 2,
    titulo: "O painel",
    curto: "Painel",
    duracaoMin: 8,
    slides: [
      de("1.6", {
        historia: {
          capitulo: "inicio",
          quando: "Domingo, almoço na casa do pai",
          cena: "Roberto levanta duas vezes da mesa para ir ao banheiro. À noite, também.",
          falas: [{ quem: "roberto", texto: "Isso é da idade. Homem não fica correndo pra médico." }],
        },
        notaApresentador: "Guarde o Roberto: ele volta nas luzes de alerta e no fim.",
      }),
      de("2.1", {
        notaApresentador:
          "O carro avisa: luz, barulho, manual de revisão. O corpo quase não avisa — e, quando avisa, a gente diz 'é da idade', como o Roberto.",
      }),
      de("3.1", {
        notaApresentador: "Peça no chat: M para mito, V para verdade. Espere uns segundos e vire a carta.",
      }),
      de("3.1r", {
        notaApresentador: "Ponte: se não dá para esperar sentir, o que olhar? Quatro números.",
      }),
      de("2.2", {
        notaApresentador:
          "Chat: 'quem sabe a própria pressão? escreva S ou N'. Depois: 'e a cintura?'. Ninguém precisa saber todos — é o primeiro item da próxima consulta.",
      }),
      {
        id: "o.pressao",
        tipo: "numeros",
        sobre: "O número que não dá sinal",
        titulo: "A pressão não avisa.",
        numeros: [
          { valor: "30%", rotulo: "dos adultos têm pressão alta", detalhe: "capitais, 2024 · eram 23% em 2006" },
          { valor: "12/8", rotulo: "já é pré-hipertensão", detalhe: "diretriz brasileira, 2025" },
          { valor: "R$ 0", rotulo: "o remédio, na Farmácia Popular", detalhe: "desde fev/2025" },
        ],
        destaque: "Se descobre medindo — na farmácia, na UBS, no trabalho.",
        fonteIds: ["vigitel2024", "diretrizHA2025", "malta2018", "farmaciaPopular"],
        notaApresentador:
          "Pesquisas brasileiras mostram que parte de quem tem pressão alta não sabe: ela só aparece quando se mede. A nova diretriz (2025) passou o normal para abaixo de 12 por 8; de 12 a 13,9 por 8 a 8,9 já pede mudar hábitos. Chat: 'quando foi a última vez que você mediu a pressão? escreva o ano'.",
      },
      de("2.3b", {
        notaApresentador:
          "Vigitel, capitais: peso e cigarro de 2024, álcool de 2023 (5 doses ou mais numa ocasião), sono medido pela primeira vez. Chat: 'qual desses é o seu?' — ninguém precisa responder. Ligue com o Davi: ronca, dorme mal, explode por pouco. Não é culpa: é por onde começar.",
      }),
      {
        id: "o.sono",
        tipo: "numeros",
        sobre: "Sono não é luxo",
        titulo: "Ronco com pausa é luz do painel.",
        numeros: [
          { valor: "7 h", rotulo: "de sono por noite, no mínimo", detalhe: "com horário regular" },
          { valor: "1 em 3", rotulo: "adultos de São Paulo têm apneia", detalhe: "32,8%, medido em laboratório do sono" },
          { valor: "4×", rotulo: "mais chance de apneia no homem", detalhe: "peso e idade também pesam" },
        ],
        destaque: "Dormir mal cobra na pressão, no peso e no humor.",
        fonteIds: ["watson2015", "tufik2010"],
        notaApresentador:
          "Estudo EPISONO, de São Paulo, com polissonografia em mais de mil adultos. Lembre do Davi: ronca, dorme mal, explode por pouco. Quem dorme ao lado costuma perceber primeiro as pausas na respiração — vale contar ao médico. Dormir pouco de forma habitual se associa a pressão alta, ganho de peso, diabetes e depressão.",
      },
      de("2.4", {
        notaApresentador:
          "1 minuto em silêncio: cada um dá nota de 0 a 10 para as oito áreas, de cabeça ou num papel. Depois, chat: 'escreva o número da área mais torta'. Leia o padrão que aparecer (sono e corpo costumam liderar). Não é a nota mais baixa que importa: é a roda girar torta. Não é teste: é ferramenta de reflexão — na trilha, ela vira um gráfico que dá para refazer em dezembro.",
      }),
    ],
  },
  {
    id: "revisao",
    numero: 3,
    titulo: "A revisão",
    curto: "Revisão",
    duracaoMin: 8,
    slides: [
      de("3.4", {
        notaApresentador: "Chat: M ou V. Muita gente aposta em verdade.",
      }),
      de("3.4r"),
      de("4.1", {
        destaque: "O item certo, na idade certa.",
        linhas: [
          { faixa: "Desde os 18", itens: ["Pressão", "Peso e cintura", "Sono, cabeça e álcool"] },
          { faixa: "A partir dos 35", itens: ["Glicemia", "Colesterol"] },
          { faixa: "A partir dos 45–50", itens: ["Próstata: conversar com o médico", "Intestino"] },
        ],
        fonteIds: ["krogsboll2019", "diretrizHA2025", "sbd2024", "sbu", "msInca", "harding2020", "fitSus2026"],
        notaApresentador:
          "Pincelada: a montadora não troca todas as peças em toda revisão — e o médico ajusta ao seu caso. Próstata em uma frase honesta: o PSA não é consenso. A SBU recomenda conversar a partir dos 50 (45 se negro ou com pai ou irmão com a doença); o Ministério da Saúde não indica para todo homem sem sintoma. Em 1.000 homens acompanhados por 16 anos, o exame evita cerca de 2 mortes, com riscos do outro lado (alarme falso, biópsia à toa). A decisão é sua, com o médico. Intestino: o SUS oferece o teste nas fezes dos 50 aos 75.",
      }),
      {
        id: "o.franklin",
        tipo: "frase",
        titulo: "Um grama de prevenção vale um quilo de cura.",
        destaque: "Benjamin Franklin, 1735",
        icone: "revisao",
        notaApresentador:
          "Franklin escreveu isso sobre incêndios na Filadélfia, num jornal de 1735 — e virou regra da saúde. É a revisão por quilometragem em uma frase.",
      },
      de("4.7", {
        notaApresentador:
          "Quase nunca se fala do intestino no Novembro Azul. Chat: 'alguém sabia que o intestino é o 2º?'. Sem detalhar exame: o SUS oferece o teste nas fezes dos 50 aos 75, a cada 2 anos.",
      }),
      de("4.8", {
        destaque: "Luz acesa não é sentença.",
        notaApresentador:
          "Como no carro: vermelha, pare agora; laranja, vá logo; amarela, marque. O Roberto levantando à noite? Luz amarela. Irritação ou tristeza por 2 semanas também é luz do painel: é o próximo bloco. Pensamento de desistir da vida é luz vermelha: CVV 188 ou atendimento já.",
      }),
      de("4.8b", {
        itens: ["A próstata cresce com a idade", "Aperta o canal: jato fraco, levantar à noite", "Não é câncer — e tem tratamento"],
        destaque: "Quase sempre é benigno. A consulta confirma.",
        notaApresentador:
          "1 minuto. É o que o Roberto tinha. O crescimento benigno acontece em volta do canal da urina — por isso aperta e faz levantar à noite. Não é câncer e não vira câncer. O câncer, no começo, costuma não dar sintoma nenhum: por isso a gente não espera sentir, a gente conversa com o médico.",
      }),
      de("3.2", {
        notaApresentador: "Chat: M ou V. Este pega muita gente.",
      }),
      de("3.2r", {
        notaApresentador:
          "PSA alto é ponto de partida, não diagnóstico: o crescimento benigno e inflamações também sobem o valor. Hoje, depois de um PSA alterado, muitas vezes vem a ressonância — e a biópsia só se ela mostrar algo.",
      }),
    ],
  },
  {
    id: "medos",
    numero: 4,
    titulo: "Os medos",
    curto: "Medos",
    duracaoMin: 8,
    slides: [
      de("4.2", {
        historia: {
          capitulo: "meio",
          quando: "Três semanas depois",
          cena: "Davi ronca, dorme mal, explode por pouco. Lia perde a paciência.",
          falas: [
            { quem: "lia", texto: "Você PRECISA ir ao médico!" },
            { quem: "davi", texto: "Eu tô ótimo." },
          ],
          desfecho: "E adia mais um pouco.",
        },
        notaApresentador: "Não julgue a Lia: ela está preocupada. Davi sabe que deveria ir. Então por que não vai?",
      }),
      {
        id: "o.medo",
        tipo: "frase",
        titulo: "Não é falta de informação. É medo.",
        icone: "cabeca",
        destaque: "Descobrir. Ser examinado. Parecer fraco. Perder tempo.",
        fonteIds: ["gomes2007", "addis2003"],
        notaApresentador:
          "Pesquisas brasileiras com os próprios homens mostram isso: medo de descobrir, vergonha de se expor, cuidado visto como coisa de mulher, horário que não bate. Chat: 'qual desses pesa mais pra você? escreva o número, de 1 a 4'. Ninguém precisa se explicar.",
      },
      {
        id: "o.coragem",
        tipo: "frase",
        titulo: "O que a vida quer da gente é coragem.",
        destaque: "Guimarães Rosa, Grande Sertão: Veredas",
        icone: "raio",
        notaApresentador:
          "Fala do Riobaldo. Coragem aqui não é falta de medo: é ir com medo mesmo. Ponte: e o que o medo diz? Vamos responder a ele.",
      },
      de("6.2", {
        titulo: "O que o medo diz — e a resposta",
        fonteIds: ["sweeny2010", "gomes2007", "gomes2008", "addis2003"],
        notaApresentador:
          "Os pares aparecem um a um. Não é para brigar com o medo: é para responder a ele — é a TCC. Epicteto, citado por Aaron Beck: 'não são as coisas que nos perturbam, mas o que pensamos delas'.",
      }),
      {
        id: "o.imaginacao",
        tipo: "frase",
        titulo: "Sofremos mais na imaginação do que na realidade.",
        destaque: "Sêneca, Cartas a Lucílio",
        icone: "olho",
        notaApresentador:
          "Carta 13. O medo de descobrir imagina o pior; a consulta quase sempre encontra algo tratável. Hoje, muito câncer de próstata é só acompanhado de perto: descobrir não quer dizer operar.",
      },
      {
        id: "o.protect",
        tipo: "numeros",
        sobre: "Câncer de próstata localizado, 15 anos depois",
        titulo: "Descobrir não quer dizer operar.",
        numeros: [
          { valor: "97%", rotulo: "não morreram da doença", detalhe: "1.643 homens, 15 anos" },
          { valor: "3", rotulo: "caminhos: acompanhar, operar ou irradiar", detalhe: "sobrevivência parecida" },
        ],
        destaque: "Descobrir cedo dá tempo e dá escolha.",
        fonteIds: ["hamdy2023"],
        notaApresentador:
          "Estudo ProtecT (NEJM 2023): homens com câncer de próstata localizado, sorteados entre monitoramento ativo, cirurgia e radioterapia. A morte pela doença foi baixa e parecida nos três; os tratamentos trouxeram mais efeitos na função urinária e sexual. Por isso, para muitos, acompanhar de perto é uma opção — decidida com o médico. É a resposta ao medo de descobrir.",
      },
      {
        id: "o.conserto",
        tipo: "duasColunas",
        sobre: "Vale a pena",
        titulo: "Revisão sai mais barata que conserto",
        colunas: [
          { titulo: "Revisão", icone: "revisao", tom: "aceso", itens: ["Uma manhã", "Exames de rotina", "Remédio grátis na Farmácia Popular"] },
          { titulo: "Conserto", icone: "ampulheta", tom: "neutro", itens: ["Tratamento longo", "Dias longe de casa", "O problema decide"] },
        ],
        destaque: "R$ 3,45 bilhões ao SUS em um ano. Cuidar cedo custa menos.",
        fonteIds: ["nilson2020", "farmaciaPopular"],
        notaApresentador:
          "Resposta ao 'não tenho tempo nem dinheiro'. O valor é de pressão alta, diabetes e obesidade em 2018 (dado do SUS), 72% dele com gente de 30 a 69 anos — a idade de quem está aqui. Pressão alta descoberta cedo se trata com remédio gratuito; tarde, vira internação.",
      },
      {
        id: "o.pessoa",
        tipo: "frase",
        titulo: "Tudo vale a pena se a alma não é pequena.",
        destaque: "Fernando Pessoa, “Mar português”, Mensagem",
        icone: "olho",
        notaApresentador:
          "Leia devagar. Uma manhã de consulta vale a pena. Chat: 'o que vale a pena para você cuidar?' — família, viagem, neto, time. Leia algumas respostas.",
      },
    ],
  },
  {
    id: "silencio",
    numero: 5,
    titulo: "O silêncio dos homens",
    curto: "Silêncio",
    duracaoMin: 8,
    slides: [
      {
        id: "o.otimo",
        tipo: "frase",
        titulo: "“Eu tô ótimo.”",
        destaque: "A frase que mais esconde coisa.",
        imagem: "/historia/lia-3.jpg",
        alt: "Ilustração: Lia de braços cruzados, aflita, e Davi ao lado, cansado, de braços cruzados e olhar desviado.",
        notaApresentador:
          "Volte ao Davi: ronca, dorme mal, explode — e responde 'eu tô ótimo'. Chat: 'quantas vezes você disse isso esta semana sem ser verdade?'. Não precisa responder.",
      },
      de("6.1b", {
        destaque: "Número baixo não é sofrer menos. É falar menos.",
        notaApresentador:
          "Chat: 'qual dessas você ouviu em casa?'. A couraça foi aprendida cedo e já protegeu muita gente — não é para atacar, é para ver o preço: protege do golpe e do cuidado também. Brené Brown: a regra que os homens sentem é 'não pareça fraco'.",
      }),
      {
        id: "o.brene",
        tipo: "frase",
        titulo: "Vulnerabilidade não é fraqueza.",
        destaque: "Brené Brown, A coragem de ser imperfeito",
        icone: "conversa",
        notaApresentador:
          "Brené Brown pesquisa vergonha e coragem há mais de 20 anos. Dizer 'não tô bem' é coragem, não fraqueza. É o oposto da couraça do slide anterior.",
      },
      de("5.1", {
        destaque: "Contando esses sinais, homens e mulheres empatam.",
        notaApresentador:
          "O sinal que se vê em casa costuma ser irritação, não tristeza. Lembre do Davi explodindo por pouco. Slide também para as parceiras.",
      }),
      de("5.2", {
        notaApresentador:
          "Muito homem tem amigo pro futebol e pro churrasco; para a conversa difícil, a lista encolhe. Chat: 'com quantas pessoas você teria a conversa difícil? escreva um número'. O Estudo de Harvard, há mais de 80 anos, chega no mesmo lugar: relações boas mantêm a gente mais saudável.",
      }),
      {
        id: "o.ultimavez",
        tipo: "pergunta",
        titulo: "Quando foi a última vez que você respondeu “como você está?” de verdade?",
        segunda: "E quando foi a última vez que você perguntou — e esperou a resposta?",
        segundaJa: true,
        notaApresentador:
          "Chat opcional: ninguém precisa responder. Deixe 10 segundos de silêncio entre as duas. Ponte para os três jeitos de começar.",
      },
      {
        id: "o.silencio",
        tipo: "lista",
        sobre: "Quebrar o silêncio começa pequeno",
        titulo: "Três jeitos de começar",
        icones: ["conversa", "olho", "juntos"],
        itens: ["Trocar o “tô bem” por uma verdade", "Perguntar de novo: “tá tudo bem mesmo?”", "Ter uma pessoa para a conversa difícil"],
        destaque: "A segunda pergunta é a que abre a porta.",
        fonteIds: ["ruok"],
        notaApresentador:
          "A segunda pergunta é a que abre a porta: a primeira resposta é automática.",
      },
      de("5.3"),
    ],
  },
  {
    id: "junto",
    numero: 6,
    titulo: "Eu vou junto",
    curto: "Junto",
    duracaoMin: 7,
    slides: [
      de("6.3", {
        notaApresentador:
          "Antes da Lia: por que o 'você PRECISA' não funciona. Susto sem caminho trava; cobrança soa como ordem e ativa a resistência (reatância). O que funciona, segundo as revisões: exemplo de outros homens, caminho claro e cuidado apresentado como força. Por isso esta palestra não usa foto de doença nem 'faça senão'.",
      }),
      de("6.4", {
        notaApresentador:
          "Volta a Lia. A cobrança fez o Davi se fechar: quanto mais pressão, mais resistência. Davi respondeu: '...pode ser.' Mesma preocupação, outra porta. Chat: '1 ou 2: qual você ouviria?'. Pascal: a gente se convence mais pelas razões que descobre sozinho.",
      }),
      de("7.0", {
        historia: {
          capitulo: "meio",
          quando: "Domingo seguinte",
          cena: "Davi mostra ao pai a tela de agendamento. Roberto torce o nariz — mas olha.",
          falas: [{ quem: "davi", texto: "Pai, deixa eu te mostrar uma coisa." }],
        },
      }),
      de("7.1", {
        destaque: "Convite pequeno: “Eu vou junto.”",
        notaApresentador:
          "O 'você que sabe' parece respeito, mas fecha a porta. O 'eu vou junto' tira o peso de ir sozinho — e o Davi acaba indo também. Pergunte, ouça sem sermão, sugira um passo, ofereça ir junto e volte a perguntar na semana que vem.",
      }),
      {
        id: "o.time",
        tipo: "numeros",
        sobre: "Football Fans in Training, Escócia",
        titulo: "Homem adere quando é coisa de time.",
        numeros: [
          { valor: "39%", rotulo: "perderam 5% do peso ou mais em 12 meses", detalhe: "sem o programa: 11%" },
          { valor: "747", rotulo: "torcedores de 35 a 65 anos", detalhe: "encontros no próprio clube" },
        ],
        destaque: "Junto — em casa, no trabalho, no time — funciona melhor.",
        fonteIds: ["hunt2014", "sagar2019"],
        notaApresentador:
          "Ensaio publicado no Lancet: o programa era no estádio, com a linguagem do futebol e os colegas de torcida. Para quem lidera equipe: campanha em grupo, caminhada do time, liberar uma manhã para a consulta. Chat: 'o que daria para fazer junto aí na sua empresa?'.",
      },
      {
        id: "o.quemjunto",
        tipo: "pergunta",
        titulo: "Quem você levaria junto à consulta?",
        segunda: "E quem levaria você?",
        segundaJa: true,
        notaApresentador:
          "Chat: 'escreva só a relação: pai, irmão, amigo, parceira'. Leia algumas. A segunda pergunta costuma pegar: às vezes quem precisa ir somos nós.",
      },
      de("7.3", {
        notaApresentador:
          "Fale direto com as mulheres e com quem cuida de alguém: parceiras, filhas, mães, amigos. Repare na irritação, não só na tristeza. E com os homens: quem cuida também precisa de cuidado.",
      }),
    ],
  },
  {
    id: "compromisso",
    numero: 7,
    titulo: "O compromisso",
    curto: "Compromisso",
    duracaoMin: 7,
    slides: [
      de("8.0", {
        notaApresentador:
          "Sem culpa e sem susto: não é 'e se você morrer'. É lembrar que o homem é peça de muita engrenagem. 'Pense em três nomes' — e deixe 10 segundos de silêncio.",
      }),
      de("8.4", {
        notaApresentador:
          "Final realista: nenhum achou o que temia, os dois acharam algo para cuidar. Volte ao Sêneca: sofremos mais na imaginação. O Davi foi pelo pai e acabou indo por ele mesmo.",
      }),
      de("8.1", {
        notaApresentador:
          "Clique em Começar: 60 segundos. Câmera desligada ajuda — olhos fechados, se quiserem. Silêncio de verdade. Depois, chat opcional: 'o que o seu eu de 70 anos te pediu?'. O efeito é de curto prazo: por isso o compromisso vem colado.",
      }),
      {
        id: "o.clear",
        tipo: "frase",
        titulo: "Você não sobe ao nível das suas metas. Cai ao nível dos seus sistemas.",
        destaque: "James Clear, Hábitos Atômicos",
        icone: "agenda",
        notaApresentador:
          "Meta é 'cuidar da saúde'. Sistema é 'segunda, depois do almoço, eu ligo e marco'. É isso que vem agora.",
      },
      {
        id: "o.compromisso",
        tipo: "lista",
        sobre: "O que você leva daqui",
        titulo: "Meu compromisso",
        icones: ["agenda", "conversa", "juntos"],
        itens: ["Marcar a minha revisão esta semana", "Contar a alguém como estou de verdade", "Convidar alguém: “Eu vou junto.”"],
        destaque: "Se for ___, então eu ___. Escreva agora.",
        fonteIds: ["gollwitzer2006", "pnaish2009"],
        notaApresentador:
          "Volte ao 'você sai daqui com'. Escolha um item — só um já vale. 'Vou ver isso' não vira agenda; quando, onde e o quê, sim. Exemplo: 'Se for segunda, depois do almoço, então eu ligo e marco.' Peça que escrevam no lembrete do celular agora, 30 segundos, e quem quiser cole no chat.",
      },
      de("8.3", {
        notaApresentador: "Plano de saúde, UBS pelo SUS ou medicina do trabalho. Confira com o RH o que a sua empresa oferece — só cite o que existe de fato.",
      }),
      de("8.5"),
    ],
  },
  {
    id: "perguntas",
    numero: 8,
    titulo: "Perguntas",
    curto: "Perguntas",
    duracaoMin: 8,
    slides: [
      de("9.1", {
        notaApresentador:
          "Leia as perguntas do chat; ninguém precisa se identificar. Dúvida clínica específica: 'leve para o seu médico'. PSA: 'depende de você e do seu médico; em 1.000 homens, evita cerca de 2 mortes, com riscos do outro lado; o que vale para todos é ir à consulta'.",
      }),
    ],
  },
];

/** Os quatro medos, com respostas de uma linha. */
const RESPOSTAS: Record<string, { automatico?: string; resposta: string }> = {
  descobrir: { resposta: "Não saber não muda nada. Só atrasa." },
  vergonha: { resposta: "Dura minutos. Vergonha não protege." },
  aguenta: { resposta: "Aguentar não é cuidar." },
  tempo: { automatico: "Não tenho tempo (nem dinheiro).", resposta: "Uma manhã agora, ou semanas depois." },
};
const MEDOS_ONLINE = ["descobrir", "vergonha", "aguenta", "tempo"].map((id) => {
  const p = PENSAMENTOS.find((x) => x.id === id);
  if (!p) throw new Error(`Pensamento ${id} não existe`);
  return { ...p, ...RESPOSTAS[id] };
});

export const KIT_PROBEM_PALCO_ONLINE: KitPalco = {
  ...KIT_PROBEM_ONLINE,
  blocos: BLOCOS_PROBEM_ONLINE,
  pensamentos: MEDOS_ONLINE,
};
