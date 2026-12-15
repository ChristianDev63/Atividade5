const input = document.getElementById('inputItem');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaUl = document.getElementById('lista');
const mensagemVazia = document.getElementById('mensagemVazia');

let itens = JSON.parse(localStorage.getItem('listaCompras')) || [];

function salvarNoStorage() {
  localStorage.setItem('listaCompras', JSON.stringify(itens));
}

function renderizarLista() {
  listaUl.innerHTML = '';

  mensagemVazia.style.display = itens.length === 0 ? 'block' : 'none';

  itens.forEach((item, index) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = item;

    const btnRemover = document.createElement('button');
    btnRemover.textContent = 'Remover';
    btnRemover.className = 'btn-remover';
    btnRemover.addEventListener('click', () => removerItem(index));

    li.appendChild(span);
    li.appendChild(btnRemover);
    listaUl.appendChild(li);
  });
}


function adicionarItem() {
  const texto = input.value.trim();

  if (texto !== '') {
    itens.push(texto);
    salvarNoStorage();
    renderizarLista();
    input.value = '';
    input.focus();
  }
}


function removerItem(index) {
  itens.splice(index, 1);
  salvarNoStorage();
  renderizarLista();
}

btnAdicionar.addEventListener('click', adicionarItem);

input.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    adicionarItem();
  }
});

renderizarLista();