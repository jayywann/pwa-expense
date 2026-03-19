const expenseName = document.getElementById('expenseName');
const expenseAmount = document.getElementById('expenseAmount');
const addBtn = document.getElementById('addBtn');
const expenseList = document.getElementById('expenseList');
const totalAmountDisplay = document.getElementById('totalAmount');

// Load expenses from local storage or start empty
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function updateUI() {
    expenseList.innerHTML = '';
    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;
        
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${expense.name}</span>
            <span>₱${expense.amount} 
                <button class="delete-btn" onclick="deleteExpense(${index})">X</button>
            </span>
        `;
        expenseList.appendChild(li);
    });

    totalAmountDisplay.textContent = total;
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

function addExpense() {
    const name = expenseName.value.trim();
    const amount = parseFloat(expenseAmount.value);

    if (name !== '' && !isNaN(amount) && amount > 0) {
        expenses.push({ name, amount });
        expenseName.value = '';
        expenseAmount.value = '';
        updateUI();
    }
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    updateUI();
}

addBtn.addEventListener('click', addExpense);

// Initial load
updateUI();
// ---------- PWA SERVICE WORKER REGISTRATION ----------
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .then(registration => {
                console.log('Service Worker registered successfully:', registration.scope);
            })
            .catch(error => {
                console.error('Service Worker registration failed:', error);
            });
    });
}