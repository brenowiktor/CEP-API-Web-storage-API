document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target;
    const cepInformado = elemento.value;

    if(!(cepInformado.length === 8))
        return;

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {

            if(!data.erro){
                document.getElementById('rua').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;
            }else{
                alert("CEP não encontrado.")
            }

        })
        .catch(error => console.error("erro ao buscar o CEP: ", error));
})

document.getElementById("cadastro").addEventListener("click", () => {
    const dadosUsuario = {
        cep: document.getElementById('cep').value,
        rua: document.getElementById('rua').value,
        bairro: document.getElementById('bairro').value,
        cidade: document.getElementById('cidade').value,
        estado: document.getElementById('estado').value,
        numero: document.getElementById('numero').value
    };

    const todoPreenchido = Object.values(dadosUsuario).every(valor => valor.trim() !== "");

    if(!todoPreenchido) {
        alert ("Preencha todos os campos antes  de cadastrar.");
        return;
    }

    localStorage.setItem("enderecoUsuario", JSON.stringify(dadosUsuario));
    alert("Cadastro salvo com sucesso!");

})

window.addEventListener("load", ()=> {
    const dadosSalvos = localStorage.getItem("enderecoUsuario");

    if (dadosSalvos) {
        const dados = JSON.parse(dadosSalvos);
        document.getElementById('cep').value = dados.cep;
        document.getElementById('rua').value = dados.rua;
        document.getElementById('bairro').value = dados.bairro;
        document.getElementById('cidade').value = dados.cidade;
        document.getElementById('estado').value = dados.estado;
        document.getElementById('numero').value = dados.numero;
    }
})