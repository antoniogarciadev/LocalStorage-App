//Aplicando o localStore

var userList = [];

//Função que é executda logo que a páfina carega para verificar se há dados no localStorafe
function carregar(){
    if(localStorage.length != 0){// Se o localStorage não estiver vazio, o array userList ira pegar os dados guardados nele
        userList = JSON.parse(localStorage.getItem("usersData"));

        //let users = JSON.parse(localStorage.getItem("usersData"));

        console.log("Dados Salvos");
        for(let user of userList){
            console.log(`${user.name} ${user.age}`);
        }

    }else{
        console.log("Não há dados salvos no localStorafe");
    }
}


//Função que serve para verificar se os dados informados no formulário são corretos.
function verifyContent(nome, idade){
    if((nome.length == 0 ) && (idade.length == 0)){
        return false;
    }else if((nome.length == 0) && (idade.length != 0)){
        return false;
    }else if((nome.length != 0) && (idade.length == 0)){
        return false;
    }else{
        return true;
    }
}


//Função que salva os dados dos usuários
function salvar(){
    let nome = document.querySelector("#name").value;
    let idade = document.querySelector("#age").value;

    if(verifyContent(nome, idade)){
        console.log(`Condição ${verifyContent(nome, idade)}`);
        console.log(`Inseriu: ${nome} ${idade}`);

        userList.push({name: nome, age:idade});

        localStorage.setItem("usersData", JSON.stringify(userList));//Atribição de dados do array para o localStor

        document.querySelector("#name").value = "";
        document.querySelector("#age").value = "";
    }else{
        alert("Falta preencher um dos campos.");
        console.log(`Validação ${verifyContent(nome, idade)}`);
    }    
}


//Função que mostra os dados salvos localmente ao usuário
function showMensage(){
    var msg= document.querySelector("#mensagem");
    msg.style.visibility = "visible";
    msg.innerHTML = "";

    if(userList.length == 0){
        console.log("LocalStorage vazio, insira novos dados no formulário");

        msg.innerHTML += "<p id='erromsg'>Não há nada salvo no localStorage! <br> Insira novos dados no formulário.</p>";
    }else{
        msg.innerHTML += "<h2>Dados Salvos:</h2>";
        msg.innerHTML += `<h4>Nome   |   Idade</h4>`;

        for(let user of userList){
            //Mensagem no Frotend
            msg.innerHTML += `<p>${user.name}  |  ${user.age} anos de idade<br></p>`;

            //Mensagem no console
            console.log("Nome | Idade");
            console.log (`${user.name}  | ${user.age} anos de idade`);
        }   
    } 
}