function calculate() {

    let price = parseFloat(document.getElementById("price").value);
    let discount = parseFloat(document.getElementById("discount").value);

    if (isNaN(price) || isNaN(discount)) {
        alert("Please enter valid values");
        return;
    }

    let discountAmount = (price * discount) / 100;
    let finalPrice = price - discountAmount;

    document.getElementById("discountAmount").innerText =
        "$" + discountAmount.toFixed(2);

    document.getElementById("finalPrice").innerText =
        "$" + finalPrice.toFixed(2);
}