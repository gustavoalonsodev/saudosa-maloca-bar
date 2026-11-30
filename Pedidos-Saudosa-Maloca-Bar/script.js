// =============================================
//  CEUNSP · Desenvolvimento Front-End para Web
//  Aula 06 · Exemplo 5 — Clínica veterinária
//
//  Um sistema de cadastro que GUARDA os dados no próprio
//  navegador, sem banco de dados e sem internet.
//
//  O segredo é o localStorage: uma "gaveta" que o navegador
//  mantém no computador. O que você guarda lá continua guardado
//  mesmo depois de fechar a página ou desligar o computador.
//
//  DESAFIOS:
//   1. Troque o nome da clínica (no HTML) e as cores (no CSS).
//   2. Mude os textos dos avisos.
//   3. Acrescente uma espécie nova no select do HTML.
//   4. Crie o campo "Idade" e mostre a idade na ficha.
//   5. Crie o campo "Valor" na consulta e mostre na lista.
// =============================================


// ---------------------------------------------
// BLOCO 1: ABRIR A GAVETA (carregar o que já estava salvo)
// localStorage.getItem pega o texto guardado com aquele nome.
// JSON.parse transforma o texto de volta numa lista de animais.
// Se a gaveta estiver vazia (primeira vez), começamos com uma lista vazia: [].
// ---------------------------------------------
let textoSalvo = localStorage.getItem("clinica-animais");
let animais = [];

if (textoSalvo !== null) {
  animais = JSON.parse(textoSalvo);
}

// Guarda qual animal está com a ficha aberta (-1 = nenhum)
let escolhido = -1;


// ---------------------------------------------
// BLOCO 2: GUARDAR NA GAVETA
// O localStorage só guarda texto. Por isso usamos JSON.stringify,
// que transforma a lista de animais num texto.
// Chamamos esta função toda vez que alguma coisa muda.
// ---------------------------------------------
function salvar() {
  let texto = JSON.stringify(animais);
  localStorage.setItem("clinica-animais", texto);
}


// ---------------------------------------------
// BLOCO 3: PEGAR OS ELEMENTOS DA PÁGINA
// ---------------------------------------------
let formCadastro = document.querySelector("#form-cadastro");
let campoNomeAnimal = document.querySelector("#nome");
let campoEspecie = document.querySelector("#lanche");
let campoNomeDono = document.querySelector("#endereco");
let campoTelefone = document.querySelector("#telefone");
let campoMotivo = document.querySelector("#motivo");
let aviso = document.querySelector("#aviso");

let campoBusca = document.querySelector("#busca");
let lista = document.querySelector("#lista");
let botaoApagar = document.querySelector("#apagar-tudo");

let ficha = document.querySelector("#ficha");

let fichaNome = document.querySelector("#ficha-nome");
let fichaCliente = document.querySelector("#ficha-cliente");
let fichaLanche = document.querySelector("#ficha-lanche");
let fichaTelefone = document.querySelector("#ficha-telefone");
let fichaEndereco = document.querySelector("#ficha-endereco");
let fichaMotivo = document.querySelector("#ficha-motivo");

// ---------------------------------------------
// BLOCO 4: CADASTRAR UM ANIMAL
// ---------------------------------------------
formCadastro.addEventListener("submit", function (evento) {
  evento.preventDefault();

  // confere se os campos principais foram preenchidos
  if (campoNomeAnimal.value === "" || campoNomeDono.value === "" || campoTelefone.value === "") {
    aviso.textContent = "Preencha seu nome, seu Endereço e seu Telefone";   // >>> PERSONALIZE
    aviso.style.color = "#B42318";
    return;   // para aqui, não cadastra
  }

  // monta a "ficha" do animal: um objeto com vários dados juntos
  let animal = {
    nome: campoNomeAnimal.value,
    especie: campoEspecie.value,
    dono: campoNomeDono.value,
    telefone: campoTelefone.value,
    motivo: campoMotivo.value,
    
  };

  // coloca na lista, guarda na gaveta e atualiza a tela
  animais.push(animal);
  salvar();
  mostrarLista();

  aviso.textContent = animal.nome + " foi cadastrado!";                  // >>> PERSONALIZE
  aviso.style.color = "#0F7C73";
  formCadastro.reset();
});


// ---------------------------------------------
// BLOCO 5: MOSTRAR A LISTA DE ANIMAIS
// Apaga a lista da tela e monta de novo, um <li> para cada animal.
// Se a pessoa digitou algo na busca, mostra só os que combinam.
// ---------------------------------------------
function mostrarLista() {
  lista.innerHTML = "";
  let busca = campoBusca.value.toLowerCase();

  for (let i = 0; i < animais.length; i = i + 1) {
    let animal = animais[i];
    let texto = animal.nome + " (" + animal.especie + ") — Endereço: " + animal.dono;

    // só mostra se o texto tiver o que foi digitado na busca
    if (texto.toLowerCase().includes(busca)) {
      let item = document.createElement("li");   // cria um <li> novo
      item.textContent = texto;
      item.className = "animal";

      // clicar no animal abre a ficha dele
      item.addEventListener("click", function () {
        abrirFicha(i);
      });

      lista.appendChild(item);                   // coloca o <li> na página
    }
  }

  if (animais.length === 0) {
    lista.innerHTML = "<li>Nenhum pedido cadastrado ainda.</li>";
  }
}

// a cada letra digitada na busca, a lista é montada de novo
campoBusca.addEventListener("input", mostrarLista);


// ---------------------------------------------
// BLOCO 6: ABRIR A FICHA DE UM ANIMAL
// Mostra os dados e as consultas, da mais nova para a mais antiga.
// ---------------------------------------------
function abrirFicha(posicao) {
  escolhido = posicao;
  let animal = animais[posicao];

  fichaNome.textContent = animal.nome;
  fichaCliente.textContent = animal.nome;
  fichaLanche.textContent = animal.especie;
  fichaEndereco.textContent = animal.dono;
  fichaTelefone.textContent = animal.telefone;
  fichaMotivo.textContent = animal.motivo;

  ficha.hidden = false;
}


// ---------------------------------------------
// BLOCO 7: REGISTRAR UMA CONSULTA
// ---------------------------------------------



// ---------------------------------------------
// BLOCO 8: APAGAR TUDO (para recomeçar os testes)
// ---------------------------------------------
botaoApagar.addEventListener("click", function () {
  let certeza = confirm("Apagar todos os cadastros?");

  if (certeza) {
    animais = [];
    salvar();
    ficha.hidden = true;
    mostrarLista();
    aviso.textContent = "";
  }
});


// ---------------------------------------------
// BLOCO 9: AO ABRIR A PÁGINA
// Mostra a lista com o que já estava guardado na gaveta.
// ---------------------------------------------
mostrarLista();