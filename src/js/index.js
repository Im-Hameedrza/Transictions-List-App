// all of the DOM selections are here

const btn = document.getElementById("btn");
const btnContainer = document.getElementById("btn-container");
const transactionsContainer = document.getElementById("transactions-container");
const tableBody = document.getElementById("table-body");
const dateSort = document.getElementById("date");
const amountSort = document.getElementById("amount");
const searchInput = document.getElementById("searchInput");

// all of the API functions are here
async function getData() {
  try {
    const res = await fetch("http://localhost:3000/transactions");

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const result = await res.json();
    return result;
  } catch (err) {
    tableBody
 
    console.log(tableBody.innerHTML);

    return [];
  }
}
async function searchByRef(value) {
  const res = await fetch(
    `http://localhost:3000/transactions?refId_like=${value}`,
  );
  const result = await res.json();
  return result;
}

async function ascAmountSort() {
  const res = await fetch(
    "http://localhost:3000/transactions?_sort=price&_order=asc",
  );
  const result = await res.json();
  return result;
}

async function descAmountSort() {
  const res = await fetch(
    "http://localhost:3000/transactions?_sort=price&_order=desc",
  );
  const result = await res.json();
  return result;
}

// all of the even listeners are here

btn.addEventListener("click", async () => {
  btnContainer.classList.add("hidden");
  transactionsContainer.classList.remove("hidden");
  transactionsContainer.classList.add("flex");
  const transactions = await getData();
  createTransactions(transactions);
});

dateSort.addEventListener("click", sortByDate);

amountSort.addEventListener("click", sortByAmount);

searchInput.addEventListener("input", async (e) => {
  const filter = await searchByRef(e.target.value);

  createTransactions(filter);
});

document.addEventListener("DOMContentLoaded", async () => {});

// all functions used in event listeners are here

function createTransactions(transactions) {
  let result = "";
  transactions.forEach((transaction) => {
    result += `<tr class="border-secondary-200 border">
              <td class="text-secondary-600 py-7">${transaction.id}</td>
              <td class="${transaction.type === "افزایش اعتبار" ? "text-success" : "text-error"}">${transaction.type}</td>
              <td class="font-bold">${transaction.price.toLocaleString()}</td>
              <td class="text-secondary-600">${transaction.refId}</td>
              <td class="text-secondary-600">${new Date(transaction.date).toLocaleString()}</td>
            </tr>`;
  });
  tableBody.innerHTML = result;
}

let ascDate = false;

async function sortByDate() {
  const transactions = await getData();
  if (ascDate) {
    const sorted = transactions.sort((a, b) => {
      const dateA = a.date;
      const dateB = b.date;

      if (dateA < dateB) {
        return -1;
      }
      if (dateA > dateB) {
        return 1;
      }
    });

    createTransactions(sorted);
    ascDate = !ascDate;
  } else {
    const sorted = transactions.sort((a, b) => {
      const dateA = a.date;
      const dateB = b.date;

      if (dateA < dateB) {
        return 1;
      }
      if (dateA > dateB) {
        return -1;
      }
    });

    createTransactions(sorted);
    ascDate = !ascDate;
  }
}

let firstClicked = true;

async function sortByAmount() {
  const sortAsc = await ascAmountSort();
  const sortDesc = await descAmountSort();
  if (firstClicked === true) {
    createTransactions(sortAsc);
    firstClicked = false;
  } else {
    firstClicked = true;
    createTransactions(sortDesc);
  }
}
