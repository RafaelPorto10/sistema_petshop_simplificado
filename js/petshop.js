document.getElementById("formPet").addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nomePet").value;
    let especie = document.getElementById("especie").value;
    let sexoSelecionado = document.querySelector("input[name='sexo']:checked");
    let data = document.getElementById("data").value;

    let servicos = [];
    document.querySelectorAll(".serv:checked").forEach(item => {
        servicos.push(item.value);
    });

    let sexo = sexoSelecionado ? sexoSelecionado.value : "Não informado";

    localStorage.setItem("nomePet", nome);
    localStorage.setItem("especiePet", especie);
    localStorage.setItem("sexoPet", sexo);
    localStorage.setItem("listaServicos", servicos.join(", "));
    localStorage.setItem("dataPet", data);

    document.getElementById("resultado").innerHTML = `
        <div class="comprovante">
            <h3 class="titulo-comprovante">Pet cadastrado com sucesso! 🐾</h3>
            <p><strong>Nome:</strong> ${nome}</p>
            <p><strong>Espécie:</strong> ${especie}</p>
            <p><strong>Sexo:</strong> ${sexo}</p>
            <p><strong>Serviços:</strong> ${servicos.join(", ") || "Nenhum"}</p>
            <p><strong>Data:</strong> ${data || "Não informada"}</p>
        </div>
    `;

    document.getElementById("formPet").reset();
});