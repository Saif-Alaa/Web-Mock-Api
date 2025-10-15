 const apiUrl = "https://689f5fa73fed484cf879fb8e.mockapi.io/Users";
  const loadingDiv = document.getElementById("loading");

  function showLoading() {
    loadingDiv.style.display = "block";
  }

  function hideLoading() {
    loadingDiv.style.display = "none";
  }

  async function getUsers() {
    showLoading();
    let result = await fetch(apiUrl);
    let data = await result.json();
    hideLoading();

    let output = `<h2>Users:</h2>`;

    if (data.length === 0) {
      output += `<h2>No users</h2>`;
    } else {
      data.forEach(element => {
        output += `
              <div class="d-flex justify-content-between align-items-center border rounded p-2 m-2">

        <p>
          ID: ${element.id} - ${element.name} - ${element.city}
        </p>

        <div class="d-flex ">
     <button onclick="deleteUser(${element.id})" class="btn btn-success p-2 m-2">Delete</button>
            <button onclick="updateUserPrompt(${element.id})" class="btn btn-warning p-2 m-2">Update</button>
          </div>
        </div>
        `;
      });
    }

    document.getElementById("result").innerHTML = output;
  }

  async function getUserByID() {
    showLoading();
    let result = await fetch(apiUrl);
    let data = await result.json();
    hideLoading();

    let id = document.getElementById("searchid");
    let user = data.find(element => element.id == id.value);
    let output = `<h2>User:</h2>`;

    if (user) {
      output += `
              <div class="d-flex">

        <p>
          ID: ${user.id} - ${user.name} - ${user.city}
          <div class="d-flex">
     <button onclick="deleteUser(${user.id})" class="btn btn-success p-2 m-2">Delete</button>
            <button onclick="updateUserPrompt(${user.id})" class="btn btn-warning p-2 m-2">Update</button>
          </div>

        </p>
                </div>

      `;
    } else {
      output = `<h2>No user with this ID</h2>`;
    }

    document.getElementById("result").innerHTML = output;
    id.value = "";
  }

  async function addUser() {
    let name = document.getElementById("username");
    let city = document.getElementById("city");

    if (!name.value.trim() || !city.value.trim()) return alert("أدخل الاسم والمدينة");

    showLoading();
    await fetch(apiUrl, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ name: name.value, city: city.value })
    });
    hideLoading();

    getUsers();
    name.value = "";
    city.value = "";
  }

  async function deleteUser(id) {
    showLoading();
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    hideLoading();

    getUsers();
  }

  async function updateUser(id, newname, newcity) {
    showLoading();
    await fetch(`${apiUrl}/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ name: newname, city: newcity })
    });
    hideLoading();

    getUsers();
  }

  function updateUserPrompt(id) {
    let name = prompt("Enter new name:");
    let city = prompt("Enter new city:");
    if (name && city) updateUser(id, name, city);
  }