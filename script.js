//Aplicando o localStore
var userList = [];
var id = document.getElementById("id");

//Função que é executda logo que a páfina carega para verificar se há dados no localStorafe
function carregar(){
    if(userList.length != 0){
        localStorage.setItem("usersData", JSON.stringify(userList));
    }else if(userList.length == 0 && localStorage.getItem("usersData")){
        userList = JSON.parse(localStorage.getItem("usersData"));

        console.log("Dados Salvos");
        userList.map(user => (
            console.log(`${user.id} ${user.name} ${user.age}`)
        ));
    }else if((userList.length == 0) && (localStorage.getItem("usersData") == false)){
        console.log("Não há dados salvos no localStorafe");
    }

    // if(localStorage.getItem("usersData")){// Se existir o item userData no localStorage
        
    //     userList = JSON.parse(localStorage.getItem("usersData"));
        
    //     console.log("Dados Salvos");
    //     userList.map(user => (
    //         console.log(`${user.id} ${user.name} ${user.age}`)
    //     ));

    //     id.value = userList.length+1;

    // }else{
    //     console.log("Não há dados salvos no localStorafe");
    // } 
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
    document.querySelector("#dataContainer").style.display = "none";

    id = userList.length+1;
    let nome = document.querySelector("#name").value;
    let idade = document.querySelector("#age").value;

    //função que verifica se os campos nome e idade estão preenchidos no formulário
    if(verifyContent(nome, idade)){
        console.log(`Condição ${verifyContent(id, nome, idade)}`);
        console.log(`Inseriu:${id} ${nome} ${idade}`);

        let data = {id: id, name: nome, age: idade};

        userList.push(data);

        localStorage.setItem("usersData", JSON.stringify(userList));//Atribição de dados do array para o localStor
        document.getElementById("id").value = ""
        document.querySelector("#name").value = "";
        document.querySelector("#age").value = "";
    }else{
        alert("Falta preencher um dos campos.");
        console.log(`Validação = ${verifyContent(nome, idade)}`);
    }  
    carregar();  
}

//Função que mostra os dados salvos localmente ao usuário
function showData(){
    console.clear();
    var dataCont = document.querySelector("#dataContainer");
    var msg = document.querySelector(".tableData");
    dataCont.style.display = "block";
    msg.innerHTML = "<caption><h2>Dados Salvos 📂</h2></caption>";
    // dataCont.innerHTML += "<h2>Dados Salvos:</h2>";
    
    if(userList.length == 0){
        console.log("LocalStorage vazio, insira novos dados no formulário");

        msg.innerHTML += "<p id='erromsg'>Não há nada salvo no localStorage! <br> Insira novos dados no formulário.</p>";
    }else{
        msg.innerHTML += `<thead>
                            <tr>
                                <th>id</th>
                                <th>Nome</th>
                                <th>Idade</th>
                                <th colspan="2" >Ação</th>
                                </tr>
                        </thead>`;

                        userList.map(  user => {
                            //Mensagem no Frotend
                            msg.innerHTML += 
                            `<tbody class="tableData">
                            <tr class="data">
                            <td>${user.id}</td>
                            <td>${user.name}</td>
                            <td>${user.age}</td>
                        <td>
                            <div  class="actionButton">
                                <button class="btnAction" onclick="editData(${user.id})">Editar</button>
                                <button class="btnAction" id="delBtn" onclick="deleteData(${user.id})">Deletar</button>
                            </div>
                        </td>
                    </tr>                        
                </tbody>`;
                //Mensagem no console
                console.log("Id | Nome | Idade");
                console.log (`${user.id} | ${user.name}  | ${user.age} anos de idade`);
            }   
        );
    } 
    carregar();
}

function editData(id){
    var user = userList.find(index => index.id == id);
    console.log(user);

    document.getElementsByTagName("h1")[0].innerHTML = "Editar Dados 📝";
    document.querySelector("#id").value = user.id;
    document.querySelector("#name").value = user.name;
    document.querySelector("#age").value = user.age;
    
    //Botão de salvar registros normais
    document.getElementsByClassName("btn")[0].style.display = "none";
    document.getElementsByClassName("btn")[1].style.display = "none";
    //Botão de salvar registros alterados
    document.querySelector("#savebtn").style.display = "inline";
    document.querySelector("#cancelbtn").style.display = "inline";
}

//Função que salva os dados alterados
function saveEdit(){
    console.clear();
    let id = parseInt(document.querySelector("#id").value)
    let name = document.querySelector("#name").value;
    let age = document.querySelector("#age").value;
    let user = {id: id, name: name, age: age}
    let index = userList.findIndex(element => element.id === id);

    userList[index] = user;

    //Limpa os formulários
    document.querySelector("#id").value = "";
    document.querySelector("#name").value = "";
    document.querySelector("#age").value = "";
    
    console.log(userList[index]);
    console.log (`alteraste ${index} | ${name} | ${age}`);

    //Botão de salvar registros normais
    document.getElementsByClassName("btn")[0].style.display = "inline";
    document.getElementsByClassName("btn")[1].style.display = "inline";
    //Botão de salvar registros alterados
    document.querySelector("#savebtn").style.display = "none";
    document.querySelector("#cancelbtn").style.display = "none";

    carregar();
    showData();
}

//Função para deletar dados
function deleteData(id){
    console.clear();
    userList = userList.filter(index => { return index.id !== id});
    
    carregar();
    showData();   

    userList.map(item => {console.log(item)});
}