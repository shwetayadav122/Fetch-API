function loadUsers() {
  const container = document.getElementById("userContainer");
  const errorMsg = document.getElementById("errorMsg");

  // Clear old data
  container.innerHTML = "";
  errorMsg.textContent = "";

  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then(users => {
      users.forEach(user => {
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
          <h3>${user.name}</h3>
          <p>Email: ${user.email}</p>
          <p>Address: ${user.address.street}, ${user.address.city}</p>
        `;

        container.appendChild(div);
      });
    })
    .catch(error => {
      errorMsg.textContent =
        "Failed to fetch data. Please check your internet connection.";
      console.error(error);
    });
}

// Load data automatically when page opens
window.onload = loadUsers;