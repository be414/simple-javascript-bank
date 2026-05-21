const users = [];

function addUser(id,name,balance) {
   name = prompt('Enter user name:');
   id = prompt("Enter user id:");
   balance = prompt("Enter user balance")
   const newUser = {
    name : name,
    id : id,
    balance : balance
   };
   users.push(newUser);
}

function editUserBalanceById(newBalance) {
     id = prompt("Enter user id:");
     user = users.find(u => u.id === id);
    if (user) {
        newBalance = prompt("Enter new balance:")
        user.balance = newBalance;
    }
    else {
        alert("User not found");
    }
}


function deleteUserById() {
    const id = prompt("Enter user id:");
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
        users.splice(index, 1);
    }
}
function menu() {
    while (true) {
        const choice = prompt('Choose service:\n1 - Add user\n2 - Edit user balance by id\n3 - Delete user by id\n4 - Exit');
        if (choice === null) break;
        switch (choice.trim()) {
            case '1': addUser(); break;
            case '2': editUserBalanceById(); break;
            case '3': deleteUserById(); break;
            case '4': return;
            default: alert('Invalid choice');
        }
    }
}

menu();
console.table(users);
const btn = document.getElementById('openPromptBtn');
        btn.addEventListener('click', () => {
            if (typeof window.menu === 'function') {
                window.menu();
            } else {
                alert('Menu not ready yet.');
            }
        });