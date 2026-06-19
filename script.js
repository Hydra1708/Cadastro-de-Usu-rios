document.getElementById("CEP").addEventListener("blur", (event) => {
    const acao = event.target;
    const cepUsuario = acao.value;

    if (!(cepUsuario.length === 8))
        return;

    fetch(`https://viacep.com.br/ws/${cepUsuario}/json/`)
        .then(response => response.json())
        .then(data => {

            if (!data.erro) {
                document.getElementById("logradouro").value = data.logradouro;
                document.getElementById("estado").value = data.uf;
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("bairro").value = data.bairro;

                localStorage.setItem("cep", cepUsuario);
                localStorage.setItem("logradouro", data.logradouro);
                localStorage.setItem("estado", data.uf);
                localStorage.setItem("cidade", data.localidade);
                localStorage.setItem("bairro", data.bairro);

            }
            else {
                alert("CEP não encontrado.")
            }
        })

        .catch(error => console.error("Ocorreu um erro ao buscar o CEP", error));



})
document.addEventListener('DOMContentLoaded', () => {

    document.getElementById("CEP").value = localStorage.getItem("cep");
    document.getElementById("logradouro").value = localStorage.getItem("logradouro");
    document.getElementById("estado").value = localStorage.getItem("estado");
    document.getElementById("cidade").value = localStorage.getItem("cidade")
    document.getElementById("bairro").value = localStorage.getItem("bairro")

});