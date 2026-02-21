const vatRate = 0.14;

function addItem() {
  const tbody = document.querySelector("#itemsTable tbody");

  // we need the auto counter for the rows 
  // tbody.children.length
  // this gives the number of rows currently inside table body
 // +1 ==> because of array is 0-based

  const index = tbody.children.length + 1; 
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${index}</td>
    <td><input type="text" class="desc"></td>
    <td><input type="number" class="qty" value="1" min="1"></td>
    <td><input type="number" class="price" value="0" min="0" step="0.01"></td>
    <td class="amount text-right">0</td>
    <td><button type="button" onclick="removeItem(this)">X</button></td>
  `;

  tbody.appendChild(row);

  // add event listener on inputs inside the current row 
  // we can say 
  // document.querySelector(".parentX").querySelector(".childX").querySelector("")............
  // document.getElementById().querySelector

  row.querySelector(".qty").addEventListener("input", calculateTotals);
  row.querySelector(".price").addEventListener("input", calculateTotals);
}


function removeItem(btn) {
  btn.closest("tr").remove();
  calculateTotals();
}


function calculateTotals() {
  let subtotal = 0;

  document.querySelectorAll("#itemsTable tbody tr").forEach((row, i) => {
    const qty = parseFloat(row.querySelector(".qty").value) || 0;
    const price = parseFloat(row.querySelector(".price").value) || 0;
    const amount = qty * price;

    row.querySelector(".amount").textContent = amount.toFixed(2);

    // Update the first cell in this row to match its correct row number. // first <td>
     row.children[0].textContent = i + 1; 

    subtotal += amount;
  });

  const vat = subtotal * vatRate;
  const total = subtotal + vat;

  document.getElementById("subtotal").textContent = subtotal.toFixed(2);
  document.getElementById("vat").textContent = vat.toFixed(2);
  document.getElementById("total").textContent = total.toFixed(2);
}


document.getElementById("invoiceForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const items = [];

  document.querySelectorAll("#itemsTable tbody tr").forEach(row => {
    items.push({
      description: row.querySelector(".desc").value,
      quantity: parseFloat(row.querySelector(".qty").value),
      unitPrice: parseFloat(row.querySelector(".price").value),
      amount: parseFloat(row.querySelector(".amount").textContent)
    });
  });

  const invoiceData = {
    invoiceNo: document.getElementById("invoiceNo").value,
    invoiceDate: document.getElementById("invoiceDate").value,
    dueDate: document.getElementById("dueDate").value,
    clientName: document.getElementById("clientName").value,
    clientAddress: document.getElementById("clientAddress").value,
    clientTaxId: document.getElementById("clientTaxId").value,
    subtotal: parseFloat(document.getElementById("subtotal").textContent),
    vat: parseFloat(document.getElementById("vat").textContent),
    total: parseFloat(document.getElementById("total").textContent),
    items: items
  };

  console.log("Sending:", invoiceData);




  
});
