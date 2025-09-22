function mascara_cep() {
    let cep = document.getElementById("cep").value
    cep = cep.slice(0, 10)
    document.getElementById("cep").value = cep

    let cep_formatado = document.getElementById("cep").value


    if (cep_formatado[2] != ".") {
        if (cep_formatado[2] != undefined) {
            document.getElementById("cep").value = cep_formatado.slice(0, 2) + "." + cep_formatado[2]
        }
    }
    if (cep_formatado[6] != "-") {
        if (cep_formatado[6] != undefined) {
            document.getElementById("cep").value = cep_formatado.slice(0, 6) + "-" + cep_formatado[6]
        }
    }

}

function mascara_cpf() {
    let cpf = document.getElementById("cpf").value
    cpf = cpf.slice(0, 14)
    document.getElementById("cpf").value = cpf

    let cpf_formatado = document.getElementById("cpf").value


    if (cpf_formatado[3] != ".") {
        if (cpf_formatado[3] != undefined) {
            document.getElementById("cpf").value = cpf_formatado.slice(0, 3) + "." + cpf_formatado[3]
        }
    }
    if (cpf_formatado[7] != ".") {
        if (cpf_formatado[7] != undefined) {
            document.getElementById("cpf").value = cpf_formatado.slice(0, 7) + "." + cpf_formatado[7]
        }
    }
    if (cpf_formatado[11] != "-") {
        if (cpf_formatado[11] != undefined) {
            document.getElementById("cpf").value = cpf_formatado.slice(0, 11) + "-" + cpf_formatado[11]
        }
    }
}

function mascara_tel(){
    let tel = document.getElementById("telefone").value
    tel = tel.slice(0, 16)
    document.getElementById("telefone").value = tel

    let tel_formatado = document.getElementById("telefone").value

    if (tel_formatado[0] != "("){
        if(tel_formatado[0] != undefined){
            document.getElementById("telefone").value = "(" + tel_formatado[0]
        }
    }

    if (tel_formatado[3] != ")"){
        if(tel_formatado[3] != undefined){
            document.getElementById("telefone").value = tel_formatado.slice(0,3) + ")" + " " + tel_formatado[3]
            console.log("ok")
        }
    }

    if (tel_formatado[6] != " "){
        if(tel_formatado[6] != undefined){
            document.getElementById("telefone").value = tel_formatado.slice(0,6) + " " + tel_formatado[6]
            console.log("ok")
        }
    }

    if (tel_formatado[11] != "-"){
        if(tel_formatado[11] != undefined){
            document.getElementById("telefone").value = tel_formatado.slice(0,11) + "-" + tel_formatado[11]
        }
    }
}

function mascara_cnpj(){
    let cnpj = document.getElementById("cnpj").value
    cnpj = cnpj.slice(0, 18)
    document.getElementById("cnpj").value = cnpj

    let cnpj_formatado = document.getElementById("cnpj").value

    if (cnpj_formatado[2] != "."){
        if(cnpj_formatado[2] != undefined){
            document.getElementById("cnpj").value = cnpj_formatado.slice(0,2) + "." + cnpj_formatado[2]
        }
    }

    if (cnpj_formatado[6] != "."){
        if(cnpj_formatado[6] != undefined){
            document.getElementById("cnpj").value = cnpj_formatado.slice(0,6) + "." + cnpj_formatado[6]
        }
    }

    if (cnpj_formatado[10] != "/"){
        if(cnpj_formatado[10] != undefined){
            document.getElementById("cnpj").value = cnpj_formatado.slice(0,10) + "/"
        }
    }

    if (cnpj_formatado[11] != "0"){
        if(cnpj_formatado[11] != undefined){
            document.getElementById("cnpj").value = cnpj_formatado.slice(0,11) + "0"
        }
    }
    if (cnpj_formatado[12] != "0"){
        if(cnpj_formatado[12] != undefined){
            document.getElementById("cnpj").value = cnpj_formatado.slice(0,12) + "0"
        }
    }
    if (cnpj_formatado[13] != "0"){
        if(cnpj_formatado[13] != undefined){
            document.getElementById("cnpj").value = cnpj_formatado.slice(0,13) + "0"
        }
    }
    if (cnpj_formatado[14] != "1"){
        if(cnpj_formatado[14] != undefined){
            document.getElementById("cnpj").value = cnpj_formatado.slice(0,14) +"1"
        }
    }
    if (cnpj_formatado[15] != "-"){
        if(cnpj_formatado[15] != undefined){
            document.getElementById("cnpj").value = cnpj_formatado.slice(0,15) + "-" + cnpj_formatado[15]
        }
    }
}

function mascara_code(){
    let code = document.getElementById("codigo").value
    code = code.slice(0, 20)
    document.getElementById("codigo").value = code

    let code_formatado = document.getElementById("codigo").value

    if(code_formatado[2] != "_"){
        if(code_formatado[2] != undefined){
            document.getElementById("codigo").value = code_formatado.slice(0,2) + "_" + code_formatado[2]
        }
    }

    if(code_formatado[5] != "/"){
        if(code_formatado[5] != undefined){
            document.getElementById("codigo").value = code_formatado.slice(0,5) + "/"
        }
    }

    if(code_formatado[6] != "/"){
        if(code_formatado[6] != undefined){
            document.getElementById("codigo").value = code_formatado.slice(0,6) + "/" + code_formatado[6]
        }
    }

    if(code_formatado[10] != "-"){
        if(code_formatado[10] != undefined){
            document.getElementById("codigo").value = code_formatado.slice(0,10) + "-" + code_formatado[10]
        }
    }

    if(code_formatado[14] != "."){
        if(code_formatado[14] != undefined){
            document.getElementById("codigo").value = code_formatado.slice(0,14) + "."
        }
    }
    if(code_formatado[15] != "9"){
        if(code_formatado[15] != undefined){
            document.getElementById("codigo").value = code_formatado.slice(0,15) + "9"
        }
    }
    if(code_formatado[16] != "."){
        if(code_formatado[16] != undefined){
            document.getElementById("codigo").value = code_formatado.slice(0,16) + "." + code_formatado[16]
        }
    }
}

function enviar(){
    let modal = document.getElementById("modal")
    modal.style.display = "grid"
}

function fechar(){
    let modal = document.getElementById("modal")
    modal.style.display = "none"
}