function addNum(posNum){
    return document.getElementsByClassName("num")[posNum].innerText;
}

function addOp(posNum){
    return document.getElementsByClassName("op")[posNum].innerText;
}

function addInputNum(posNum){
    document.getElementById("operacao").value += addNum(posNum);
}

function addInputOp(posNum){
    document.getElementById("operacao").value += addOp(posNum);
}

function calcular(){
    var input = document.getElementById("operacao").value.trim();
    if (!input) {
        return;
    }

    try {
        var resultado = eval(input);
        document.getElementById("operacao").value = resultado;
    } catch (error) {
        alert("Expressão inválida. Use apenas números e operadores básicos.");
    }
}

function limpar(){
    document.getElementById("operacao").value = "";
}