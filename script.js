// script.js
function calculateTotalBill() {
  const billTotal = parseFloat(document.getElementById("billAmount").value);
  const tipPercentage = parseFloat(document.getElementById("tipPercentage").value);

  if (isNaN(billTotal) || billTotal <= 0) {
    alert("Please enter a valid dollar amount.");
    return;
  }

  const tipAmount = billTotal * tipPercentage;
  const totalBillWithTip = billTotal + tipAmount;

  document.getElementById("tipAmount").innerText = tipAmount.toFixed(2);
  document.getElementById("totalBill").innerText = totalBillWithTip.toFixed(2);
}