// Lista 03 - .map() e Destructuring

// 21. HTML Generator
const tags = [
  { t: "Home", u: "/" },
  { t: "Blog", u: "/" }
].map(({ t, u }) => `<a href="${u}">${t}</a>`);
console.log("21. HTML:", tags);

// 22. Merge de Dados
const ids = [101, 102];
const nomesUsers = ["Alice", "Bob"];
const baseDados = ids.map((id, i) => ({ id, nome: nomesUsers[i] }));
console.log("22. Base Unificada:", baseDados);

// 23. Desestruturação Dinâmica
const campo = "email";
const { [campo]: valorCampo } = { email: "teste@teste.com", id: 1 };
console.log("23. Chave Dinâmica:", valorCampo);

// 24. Sistema de Notas
const alunos = [
  { n: "A", notas: [8, 9] },
  { n: "B", notas: [5, 6] }
];
const medias = alunos.map(({ n, notas }) => ({
  nome: n,
  media: notas.reduce((a, b) => a + b, 0) / notas.length
}));
console.log("24. Médias:", medias);

// 25. Refatoração de Objeto
const configOriginal = { porta: 80, token: "SECRET", debug: true };
const { token, ...configPublica } = configOriginal;
console.log("25. Config Sem Token:", configPublica);

// 26. Calculadora de Estoque
const estoque = [
  { item: "Mouse", preco: 50, qtd: 10 }
];
const valorizado = estoque.map(i => ({ ...i, total: i.preco * i.qtd }));
console.log("26. Valor Total Estocado:", valorizado);

// 27. Desestruturação com Alias e Map
const info = [
  { id_user: 1 },
  { id_user: 2 }
].map(({ id_user: id }) => id);
console.log("27. IDs Renomeados no Map:", info);

// 28. Inversão de Matriz
const colunas = [
  [1, 2],
  [3, 4],
  [5, 6]
].map(([primeiro]) => primeiro);
console.log("28. Primeira Coluna:", colunas);

// 29. Tratamento de Dados Incompletos
const contatos = [
  { nome: "Vini", tel: "123" },
  { nome: "Ana" }
];
const normalizado = contatos.map(({ tel = "Não informado", ...r }) => ({ ...r, tel }));
console.log("29. Dados Normalizados:", normalizado);

// 30. Agregador de Classes
class Relatorio {
  gerar(users) {
    return users.map(({ nome, cargo }) => `LOG: ${nome.toUpperCase()} - ${cargo}`);
  }
}

const r = new Relatorio();
const relatorioClasse = r.gerar([
  { nome: "vini", cargo: "dev" }
]);
console.log("30. Relatório da Classe:", relatorioClasse);

const formatarArray = array => `[${array.join(", ")}]`;

const formatarObjeto = obj => {
  return `{ ${Object.entries(obj).map(([chave, valor]) => {
    return typeof valor === "string" ? `${chave}: "${valor}"` : `${chave}: ${valor}`;
  }).join(", ")} }`;
};

const formatarArrayObjetos = array => {
  return `[${array.map(obj => formatarObjeto(obj)).join(", ")}]`;
};

const exercicios = [
  {
    titulo: "21. HTML Generator",
    descricao: "Use .map() para transformar um array de objetos Link com texto e url em um array de strings contendo tags <a>.",
    resposta: `HTML: ${formatarArray(tags)}`
  },
  {
    titulo: "22. Merge de Dados",
    descricao: "Você tem dois arrays: um de IDs e outro de Nomes. Use o índice do .map() para criar um array de objetos combinando os dois.",
    resposta: `Base Unificada: ${formatarArrayObjetos(baseDados)}`
  },
  {
    titulo: "23. Desestruturação Dinâmica",
    descricao: "Use uma variável para definir qual propriedade de um objeto você quer extrair via desestruturação com chave dinâmica.",
    resposta: `Chave Dinâmica: ${valorCampo}`
  },
  {
    titulo: "24. Sistema de Notas",
    descricao: "Dado um array de objetos Alunos com um array de notas, use .map() e desestruturação para retornar um novo objeto com o nome e a média calculada.",
    resposta: `Médias: ${formatarArrayObjetos(medias)}`
  },
  {
    titulo: "25. Refatoração de Objeto",
    descricao: "Dado um objeto complexo de configuração, use desestruturação para criar um novo objeto que contenha apenas as propriedades que você deseja manter usando o rest operator.",
    resposta: `Config sem token: ${formatarObjeto(configPublica)}`
  },
  {
    titulo: "26. Calculadora de Estoque",
    descricao: "Use .map() para calcular o valor total de cada item (preco * quantidade) e retorne o objeto original acrescido da propriedade totalItem.",
    resposta: `Valor Total Estocado: ${formatarArrayObjetos(valorizado)}`
  },
  {
    titulo: "27. Desestruturação com Alias e Map",
    descricao: "Ao mapear um array de objetos, desestruture cada item no parâmetro do map renomeando as variáveis internas.",
    resposta: `IDs Renomeados no Map: ${formatarArray(info)}`
  },
  {
    titulo: "28. Inversão de Matriz",
    descricao: "Dado um array de arrays [[1, 2], [3, 4]], use .map() para extrair apenas a primeira coluna de cada sub-array.",
    resposta: `Primeira Coluna: ${formatarArray(colunas)}`
  },
  {
    titulo: "29. Tratamento de Dados Incompletos",
    descricao: 'Use .map() para iterar sobre usuários. Use desestruturação com valores padrão para garantir que, se o campo telefone não existir, ele apareça como "Não informado".',
    resposta: `Dados Normalizados: ${formatarArrayObjetos(normalizado)}`
  },
  {
    titulo: "30. Agregador de Classes",
    descricao: "Crie uma classe Relatorio. No método gerar(usuarios), use .map() para transformar as instâncias de Usuario em um formato de log resumido usando desestruturação pesada.",
    resposta: `Relatório da Classe: ${formatarArray(relatorioClasse)}`
  }
];

const areaRespostas = document.getElementById("respostas");

function carregarRespostas() {
  areaRespostas.innerHTML = "";

  exercicios.forEach(exercicio => {
    const card = document.createElement("article");
    card.classList.add("card");

    card.innerHTML = `
      <h2>${exercicio.titulo}</h2>
      <p>${exercicio.descricao}</p>
      <hr>
      <p><strong>Resposta:</strong> ${exercicio.resposta}</p>
    `;

    areaRespostas.appendChild(card);
  });
}

carregarRespostas();
