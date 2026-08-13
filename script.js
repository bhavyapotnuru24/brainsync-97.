// ===============================
// SPENDLY 2.0
// Personal Finance Dashboard
// ===============================


// DEFAULT TRANSACTIONS

let transactions = JSON.parse(
    localStorage.getItem("spendlyTransactions")
) || [

    {
        name: "Monthly Salary",
        amount: 35000,
        type: "income",
        category: "Income",
        date: "2026-08-01"
    },

    {
        name: "Food & Dining",
        amount: 850,
        type: "expense",
        category: "Food",
        date: "2026-08-10"
    },

    {
        name: "Shopping",
        amount: 2250,
        type: "expense",
        category: "Shopping",
        date: "2026-08-08"
    },

    {
        name: "Uber Ride",
        amount: 450,
        type: "expense",
        category: "Travel",
        date: "2026-08-07"
    },

    {
        name: "Mobile Bill",
        amount: 599,
        type: "expense",
        category: "Bills",
        date: "2026-08-05"
    },

    {
        name: "Restaurant",
        amount: 600,
        type: "expense",
        category: "Food",
        date: "2026-08-04"
    }

];


// ===============================
// SAVE DATA
// ===============================

function saveData() {

    localStorage.setItem(
        "spendlyTransactions",
        JSON.stringify(transactions)
    );

}


// ===============================
// CATEGORY ICON
// ===============================

function getIcon(category) {

    const icons = {

        Food: "🍔",

        Shopping: "🛍️",

        Travel: "✈️",

        Bills: "📱",

        Income: "💵"

    };

    return icons[category] || "💳";

}


// ===============================
// FORMAT MONEY
// ===============================

function money(value) {

    return "₹" +
        Number(value).toLocaleString("en-IN");

}


// ===============================
// DISPLAY TRANSACTIONS
// ===============================

function renderTransactions(list = transactions) {

    const container =
        document.getElementById("transactionList");

    const allContainer =
        document.getElementById("allTransactions");


    if (!list.length) {

        container.innerHTML =
            `<div class="empty">
                No transactions found.
            </div>`;

        if (allContainer) {

            allContainer.innerHTML =
                `<div class="empty">
                    No transactions found.
                </div>`;

        }

        return;
    }


    let html = "";


    list.forEach((transaction, index) => {

        html += createTransactionHTML(
            transaction,
            index
        );

    });


    container.innerHTML =
        html.slice(0, 5);


    if (allContainer) {

        allContainer.innerHTML =
            html;

    }

}


// ===============================
// TRANSACTION HTML
// ===============================

function createTransactionHTML(
    transaction,
    index
) {

    const amountClass =
        transaction.type === "income"
            ? "amount-income"
            : "amount-expense";


    const sign =
        transaction.type === "income"
            ? "+"
            : "-";


    const iconClass =
        transaction.category.toLowerCase();


    return `

        <div class="transaction">

            <div class="transaction-left">

                <div class="transaction-icon ${iconClass}">
                    ${getIcon(transaction.category)}
                </div>

                <div>

                    <div class="transaction-name">
                        ${transaction.name}
                    </div>

                    <div class="transaction-date">
                        ${transaction.category}
                        ·
                        ${formatDate(transaction.date)}
                    </div>

                </div>

            </div>


            <div>

                <span class="${amountClass}">
                    ${sign}${money(transaction.amount)}
                </span>

            </div>

        </div>

    `;

}


// ===============================
// FORMAT DATE
// ===============================

function formatDate(date) {

    if (!date) return "";

    const d = new Date(date);

    return d.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short"
        }
    );

}


// ===============================
// UPDATE SUMMARY
// ===============================

function updateSummary() {

    let income = 0;

    let expenses = 0;


    transactions.forEach(t => {

        if (t.type === "income") {

            income += Number(t.amount);

        } else {

            expenses += Number(t.amount);

        }

    });


    const balance =
        income - expenses;


    const savingRate =
        income > 0
            ? Math.round(
                ((income - expenses) / income) * 100
            )
            : 0;


    document.getElementById("income")
        .textContent = money(income);


    document.getElementById("expenses")
        .textContent = money(expenses);


    document.getElementById("balance")
        .textContent = money(balance);


    document.getElementById("savingRate")
        .textContent = savingRate + "%";

}


// ===============================
// NAVIGATION
// ===============================

function showSection(
    sectionId,
    clickedElement
) {

    const sections =
        document.querySelectorAll(".page-section");


    sections.forEach(section => {

        section.classList.remove(
            "active-section"
        );

    });


    const target =
        document.getElementById(sectionId);


    if (target) {

        target.classList.add(
            "active-section"
        );

    }


    const navItems =
        document.querySelectorAll(".nav-item");


    navItems.forEach(item => {

        item.classList.remove("active");

    });


    if (clickedElement) {

        clickedElement.classList.add("active");

    }


    if (sectionId === "transactions") {

        renderTransactions();

    }

}


// ===============================
// MODAL
// ===============================

function openModal() {

    document
        .getElementById("transactionModal")
        .classList.add("show");


    document
        .getElementById("transactionDate")
        .valueAsDate = new Date();

}


function closeModal() {

    document
        .getElementById("transactionModal")
        .classList.remove("show");

}


// ===============================
// ADD TRANSACTION
// ===============================

document
    .getElementById("transactionForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document
                    .getElementById("transactionName")
                    .value;


            const amount =
                Number(
                    document
                        .getElementById("transactionAmount")
                        .value
                );


            const type =
                document
                    .getElementById("transactionType")
                    .value;


            const category =
                document
                    .getElementById("transactionCategory")
                    .value;


            const date =
                document
                    .getElementById("transactionDate")
                    .value;


            if (!name || !amount || !date) {

                alert(
                    "Please fill all fields."
                );

                return;

            }


            transactions.unshift({

                name: name,

                amount: amount,

                type: type,

                category: category,

                date: date

            });


            saveData();

            renderTransactions();

            updateSummary();

            closeModal();


            document
                .getElementById("transactionForm")
                .reset();


            alert(
                "Transaction added successfully! 💚"
            );

        }
    );


// ===============================
// SEARCH
// ===============================

function searchTransactions() {

    const search =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase();


    const category =
        document
            .getElementById("filterCategory")
            .value;


    const filtered =
        transactions.filter(transaction => {

            const matchesSearch =
                transaction.name
                    .toLowerCase()
                    .includes(search);


            const matchesCategory =
                category === "all" ||
                transaction.category === category;


            return (
                matchesSearch &&
                matchesCategory
            );

        });


    renderTransactions(filtered);

}


// ===============================
// CSV EXPORT
// ===============================

function exportCSV() {

    if (!transactions.length) {

        alert(
            "No transactions to export."
        );

        return;

    }


    let csv =
        "Name,Amount,Type,Category,Date\n";


    transactions.forEach(t => {

        csv +=
            `"${t.name}",` +
            `"${t.amount}",` +
            `"${t.type}",` +
            `"${t.category}",` +
            `"${t.date}"\n`;

    });


    const blob =
        new Blob(
            [csv],
            {
                type: "text/csv"
            }
        );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href = url;

    link.download =
        "spendly-transactions.csv";


    link.click();


    URL.revokeObjectURL(url);

}


// ===============================
// INCOME BUTTON
// ===============================

function openIncomeModal() {

    openModal();


    setTimeout(() => {

        document
            .getElementById("transactionType")
            .value = "income";


        document
            .getElementById("transactionCategory")
            .value = "Income";

    }, 100);

}


// ===============================
// CLOSE MODAL WHEN CLICKING OUTSIDE
// ===============================

document
    .getElementById("transactionModal")
    .addEventListener(
        "click",
        function(event) {

            if (
                event.target === this
            ) {

                closeModal();

            }

        }
    );


// ===============================
// INITIAL LOAD
// ===============================

renderTransactions();

updateSummary();