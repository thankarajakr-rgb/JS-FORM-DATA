const form = document.getElementById("userForm");
const tableBody = document.getElementById("tableBody");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("Name").value;
    let email = document.getElementById("Email").value;
    let number = document.getElementById("Number").value;

    let genderInput = document.querySelector(
        'input[name="gender"]:checked'
    );

    if (!genderInput) {
        alert("Please select a gender");
        return;
    }

    let gender = genderInput.value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({
        name,
        email,
        number,
        gender
    });

    localStorage.setItem("users", JSON.stringify(users));

    showData();
    form.reset();
});

function showData() {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    //tableBody.innerHTML = "";

    users.forEach((user, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.number}</td>
                <td>${user.gender}</td>
            </tr>
        `;
    });
}

showData();

localStorage.clear()