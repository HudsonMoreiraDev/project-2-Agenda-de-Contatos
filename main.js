const form = document.getElementById('form-atividade')
const corpoTabela = document.querySelector('tbody')

form.addEventListener('submit' ,function(e){
    e.preventDefault()

    const usuario = document.getElementById('nome-usuario')
    const telefone = document.getElementById('telefone-usuario')

    //Inicio dos comandos para colocar o conteudo inserido em uma linha
    const linha = document.createElement('tr');
    linha.innerHTML += `
    <td>${usuario.value}</td>
    <td>${telefone.value}</td>
    <td>
        <button class="btn-remover">Remover</button>
    </td>
    `

    //a Variável corpoTabela que recebe a tbody, irá inserir um elemento filho que é a variável linha
    
    corpoTabela.appendChild(linha)
    
    //limpar os campos apos o cliente cadastrar
    usuario.value = ''
    telefone.value = ''
})

corpoTabela.addEventListener('click', function (e) {
    if(e.target.classList.contains('btn-remover')){
        e.target.closest('tr').remove()
    }
})




