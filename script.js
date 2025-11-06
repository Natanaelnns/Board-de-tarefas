const listaTarefas = [];

function adicionarSectionFilho(nomeTarefa, etiqueta) {
    const sectionPai = document.getElementById('lista-das-tarefas');

    const sectionFilho = document.createElement('section');
    sectionFilho.classList.add('tarefa-item');

    const infoDiv = document.createElement('div');
    infoDiv.classList.add('tarefa-info');

    const titulo = document.createElement('h3');
    titulo.textContent = nomeTarefa;

    const etiquetaP = document.createElement('p');
    etiquetaP.textContent = etiqueta;

    const dataConclusao = document.createElement('p');
    dataConclusao.classList.add('data-conclusao');
    dataConclusao.style.display = 'none';

    infoDiv.appendChild(titulo);
    infoDiv.appendChild(etiquetaP);
    infoDiv.appendChild(dataConclusao);

    const ConcluirTarefa = document.createElement('button');
    ConcluirTarefa.classList.add('concluir-tarefa');
    ConcluirTarefa.textContent = 'Concluir';

    const iconeConcluido = document.createElement('i');
    iconeConcluido.classList.add('fa-solid', 'fa-check', 'icone-concluido');
    iconeConcluido.style.display = 'none';

    ConcluirTarefa.appendChild(iconeConcluido);

    sectionFilho.appendChild(infoDiv);
    sectionFilho.appendChild(ConcluirTarefa);

    sectionPai.appendChild(sectionFilho);

    verificaTarefasConcluidas(ConcluirTarefa, sectionFilho,titulo,etiquetaP,iconeConcluido,dataConclusao);
    
}

function verificaTarefasConcluidas(ConcluirTarefa,sectionFilho,titulo, etiquetaP, iconeConcluido, dataConclusao){
    ConcluirTarefa.addEventListener('click', () => {
        sectionFilho.classList.toggle('concluida');

        verificaSeConluido(sectionFilho,titulo,etiquetaP,iconeConcluido,ConcluirTarefa,dataConclusao);
    });
}


function verificaSeConluido(sectionFilho,titulo,etiquetaP,iconeConcluido, ConcluirTarefa, dataConclusao){
    if (sectionFilho.classList.contains('concluida')) {
            titulo.style.textDecoration = 'line-through';
            etiquetaP.style.textDecoration = 'line-through';
            etiquetaP.style.color = '#777';
            titulo.style.color = '#777';

            iconeConcluido.style.display = 'inline-block';
            ConcluirTarefa.textContent = ''; 
            ConcluirTarefa.disabled = true;
            iconeConcluido.style.background = '#00D8A7';
            ConcluirTarefa.style.background = '#00D8A7';
            
            ConcluirTarefa.appendChild(iconeConcluido);

            const dataAtual = new Date().toLocaleDateString('pt-BR');
            dataConclusao.textContent = `Concluída em: ${dataAtual}`;
            dataConclusao.style.display = 'block';
            dataConclusao.style.color = '#888';
            dataConclusao.style.fontSize = '12px';
        } else {
            titulo.style.textDecoration = 'none';
            etiquetaP.style.textDecoration = 'none';
            titulo.style.color = '';
            etiquetaP.style.color = '';

            ConcluirTarefa.textContent = 'Concluir';
            ConcluirTarefa.appendChild(iconeConcluido);
            iconeConcluido.style.display = 'none';
            dataConclusao.style.display = 'none';
        }
}



const adicionarTarefa = document.getElementById('adicionar-tarefa');

adicionarTarefa.addEventListener('click', function(event) {
    event.preventDefault();

    const nomeTarefa = document.getElementById('id-nome-da-tarefa').value;
    const etiqueta = document.getElementById('id-etiqueta').value;

    if (nomeTarefa.trim() === "") return;

    listaTarefas.push({ nomeTarefa, etiqueta });
    adicionarSectionFilho(nomeTarefa, etiqueta);

    document.getElementById('id-nome-da-tarefa').value = "";
    document.getElementById('id-etiqueta').value = "";
});
