var orderList = [];
var prices = {
    "burger": 60,
    "fries": 50,
    "fishbol": 20,
    "kikiam": 25,
    "rice": 15,
    "drink": 20,
    "cheese": 10
};
var currentGrandTotal = 0;

function finalizeOrder() {
    var blocks = document.querySelectorAll(".item-block");
    orderList = [];
    var grandTotal = 0;

    for (var i = 0; i < blocks.length; i++) {
        var choice = blocks[i].querySelector(".food-choice").value;
        var qty = parseInt(blocks[i].querySelector(".food-quantity").value, 10);

        if (choice !== "none" && qty > 0) {
            orderList.push({
                name: choice,
                quantity: qty,
                price: prices[choice] * qty
            });
        }
    }

    var receiptArea = document.getElementById("receipt-area");

    if (orderList.length === 0) {
        receiptArea.innerHTML = "<p style='color:red;'>No items selected!</p>";
        document.getElementById("payment-section").style.display = "none";
        return;
    }

    var html = "<h3>Order Summary:</h3><ul>";

    for (var i = 0; i < orderList.length; i++) {
        var item = orderList[i];
        html += "<li>" + item.quantity + "x " + item.name + " - ₱" + item.price + "</li>";
        grandTotal += item.price;
    }

    html += "</ul><hr><strong>Total Amount: ₱" + grandTotal + "</strong>";
    receiptArea.innerHTML = html;

    currentGrandTotal = grandTotal;
    document.getElementById("payment-section").style.display = "block";
}

function processPayment() {
    var amountPaid = parseFloat(document.getElementById("amount-paid").value);
    var changeArea = document.getElementById("change-area");

    if (isNaN(amountPaid) || amountPaid < currentGrandTotal) {
        changeArea.innerHTML = "<p style='color:red;'>Insufficient amount paid! Please enter at least ₱" + currentGrandTotal + ".</p>";
    } else {
        var change = amountPaid - currentGrandTotal;
        changeArea.innerHTML = "<p style='color:green;'><strong>Payment successful!</strong><br>Amount Paid: ₱" + amountPaid + "<br>Change: ₱" + change + "</p>";

        orderList = [];
        currentGrandTotal = 0;
        document.getElementById("amount-paid").value = "";
    }
}

document.getElementById("add-item-btn").onclick = function () {
    var container = document.getElementById("order-rows-container");
    var blocks = container.querySelectorAll(".item-block");
    var newCount = blocks.length;

    var firstBlock = blocks[0];
    var newBlock = firstBlock.cloneNode(true);

    newBlock.querySelector(".choice-label").innerText = "Extra Choice " + newCount;
    newBlock.querySelector(".food-choice").selectedIndex = 0;
    newBlock.querySelector(".food-quantity").value = 1;

    container.appendChild(newBlock);
};

document.getElementById("new-order-btn").onclick = function () {
    orderList = [];
    currentGrandTotal = 0;

    document.getElementById("receipt-area").innerHTML = "";
    document.getElementById("payment-section").style.display = "none";
    document.getElementById("change-area").innerHTML = "";
    document.getElementById("amount-paid").value = "";

    var container = document.getElementById("order-rows-container");
    var firstBlock = container.querySelector(".item-block");

    firstBlock.querySelector(".choice-label").innerText = "Choice";
    firstBlock.querySelector(".food-choice").selectedIndex = 0;
    firstBlock.querySelector(".food-quantity").value = 1;

    container.innerHTML = "";
    container.appendChild(firstBlock);
};

document.getElementById("finalize-btn").onclick = finalizeOrder;
document.getElementById("pay-btn").onclick = processPayment;