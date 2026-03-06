let contractCounter = 1;
let contracts = [];

function createContract(){
    const buyer = document.getElementById("buyer").value;
    const seller = document.getElementById("seller").value;
    const value = document.getElementById("value").value;
    const deadline = document.getElementById("deadline").value;

    if(!buyer || !seller || !value || !deadline){
        alert("Please fill all fields");
        return;
    }

    const contract = {
        id: "#C" + contractCounter++,
        buyer,
        seller,
        value,
        deadline,
        status: "Created"
    };
    contracts.push(contract);
    renderContracts();

    document.getElementById("buyer").value = "";
    document.getElementById("seller").value = "";
    document.getElementById("value").value = "";
    document.getElementById("deadline").value = "";
    document.getElementById("status").innerText = "Contract created locally!";
}

function renderContracts(){
    const container = document.getElementById("contractsContainer");
    container.innerHTML = "";
    contracts.forEach((c, index)=>{
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${c.id}</h3>
            <p><strong>Buyer:</strong> ${c.buyer}</p>
            <p><strong>Seller:</strong> ${c.seller}</p>
            <p><strong>Value:</strong> ${c.value}€</p>
            <p><strong>Deadline:</strong> ${c.deadline}</p>
            <p><strong>Status:</strong> <span id="status-${index}">${c.status}</span></p>
            <button onclick="confirmDelivery(${index})" ${c.status==='Delivered'?'disabled':''}>Confirm Delivery</button>
        `;
        container.appendChild(card);
    });
}

function confirmDelivery(index){
    contracts[index].status = "Delivered";
    document.getElementById(`status-${index}`).innerText = "Delivered";
    renderContracts();
}