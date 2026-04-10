function validar() {
    let balance = parseFloat(document.getElementById("balance").value);
    let retiro = parseFloat(document.getElementById("retiro").value);
    let estado;

    if (balance < 0) estado = "blocked";
    else if (retiro > balance) estado = "denied";
    else estado = "approved";

    document.getElementById("res").innerText = estado;
}