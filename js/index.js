function validateWithdrawal() {

    let balance = Number(document.getElementById("balance").value);
    let withdrawAmount = Number(document.getElementById("withdrawAmount").value);

    if (balance < 0) {
        document.getElementById("result").textContent = "Blocked";
    } else if (withdrawAmount > balance) {
        document.getElementById("result").textContent = "Denied";
    } else {
        document.getElementById("result").textContent = "Approved";
    }
}