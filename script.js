let nome = "larapio"
let idade = "15"
let gato = "Sim"
let vip = "Não"

function FiltroDeEntrada(){
     if(nome == ""){
        return console.log("erro 400: o nome não pode estar vazio")
     }
     if(idade > 20 || idade < 0){
        return console.log("erro 400: A idade deve ser menor que 20 e maior que 0")
     }
     if(gato == "Sim" && vip == "Não"){
        return console.log("erro 400: O gato não é VIP")
    }
    else {
        return console.log("Sucesso 201")
    }
}       

FiltroDeEntrada();
