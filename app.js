// let totalExpense = 0;
// let totalIncome = 0;
// let totalProfit = 0;
// let item = [];

// function Profitcalculator() {
//     let itemDetail = document.getElementById("iteamDetail").value;
//     let totalAmount = Number(document.getElementById("totalAmount").value);
//     let itemobj = {}

//     if (totalAmount < 0) {
//         let filterAmount = -(totalAmount)
//         itemobj = {
//             name: itemDetail,
//             totalAmount: filterAmount,
//             type: "loss"
//         }
//         totalExpense += filterAmount
//     } else {
//         itemobj = {
//             name: itemDetail,
//             totalAmount: totalAmount,
//             type: "profit"
//         }
//         totalIncome += totalAmount
//     }
//     totalProfit = totalIncome - totalExpense
//     item.unshift(itemobj)
//     printData()
// }

// function printData() {
    
//     document.getElementById("totalExpen").innerText = totalExpense;
//     document.getElementById("totalIncom").innerText = totalIncome;
//     document.getElementById("totalProfit").innerText = totalProfit;



//     let listItem = ""

//     for (let i = 0; i < item.length; i++) {
//         let extraclass;
//         if (item[i].type == "loss") {
//             extraclass = "red"
//         } else {
//             extraclass = "green"

//         }
//         listItem += `
//         <div class"item${extraclass}">
//         <h1>${item[i].name}</h1>
//         <h1>${item[i].totalAmount}</h1>
//         </div>
//         `
//     }
//     document.getElementById("lists").innerHTML = listItem

// }
let totalExpense = 0;
let totalIncome = 0;
let totalProfit = 0;
let item = JSON.parse(localStorage.getItem("items")) || [];

// 🔄 Page load par data wapas load karo
window.onload = function () {
    calculateTotals();
    printData();
};

function Profitcalculator() {
    let itemDetail = document.getElementById("iteamDetail").value;
    let totalAmount = Number(document.getElementById("totalAmount").value);
    let itemobj = {};

    if (totalAmount < 0) {
        let filterAmount = -totalAmount;
        itemobj = {
            name: itemDetail,
            totalAmount: filterAmount,
            type: "loss"
        };
        totalExpense += filterAmount;
    } else {
        itemobj = {
            name: itemDetail,
            totalAmount: totalAmount,
            type: "profit"
        };
        totalIncome += totalAmount;
    }

    item.unshift(itemobj);

    // 💾 Save to localStorage
    localStorage.setItem("items", JSON.stringify(item));

    calculateTotals();
    printData();
}

// 🔢 Totals calculate karne ka function
function calculateTotals() {
    totalExpense = 0;
    totalIncome = 0;

    for (let i = 0; i < item.length; i++) {
        if (item[i].type === "loss") {
            totalExpense += item[i].totalAmount;
        } else {
            totalIncome += item[i].totalAmount;
        }
    }

    totalProfit = totalIncome - totalExpense;
}

function printData() {
    document.getElementById("totalExpen").innerText = totalExpense;
    document.getElementById("totalIncom").innerText = totalIncome;
    document.getElementById("totalProfit").innerText = totalProfit;

    let listItem = "";

    for (let i = 0; i < item.length; i++) {
        let extraclass = item[i].type === "loss" ? "red" : "green";

        // listItem += `
        // <div class="item ${extraclass}">
        //     <h1>${item[i].name}</h1>
        //     <h2>${item[i].totalAmount}</h2>
        // </div>
        // `;
        listItem += `
<div class="card ${extraclass}">
    <h2>${item[i].name}</h2>
    <p>Rs: ${item[i].totalAmount}</p>
</div>
`;
    }

    document.getElementById("lists").innerHTML = listItem;
}

