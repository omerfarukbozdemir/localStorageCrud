let userList = [];
let getUserList = [];
let nameListDOM = document.querySelector("#nameList");

function Read() {
  nameListDOM.innerHTML = "";
  if (getUserList) {
    getUserList = JSON.parse(localStorage.getItem("userList"));
  } else {
    getUserList = [];
  }
  if (getUserList != null) {
    if (getUserList.length === 0) {
      nameListDOM.innerHTML = "Hiç Kullanıcı Yok";
    } else {
      for (let i = 0; i < getUserList.length; i++) {
        nameListDOM.innerHTML += `
        <div class="user-item">
            <p>
                <i class="fa-solid fa-user"></i>
                <span>Kullanıcı : </span> ${getUserList[i]}
            </p>
            <div class="buttons">
                <button class="primary" onclick="Edit(${i})">
                    <i class="fa-solid fa-pen-to-square" ></i> Güncelle
                </button>
                <button class="danger" onclick="Delete(${i})">
                    <i class="fa-solid fa-trash" ></i> Sil
                </button>
            </div>
        </div>
                `;
      }
    }
  }
}
function Create() {
  const storage = JSON.parse(localStorage.getItem("userList"));
  let inputText = document.querySelector("#name").value;
  if (inputText == "") {
    alert("İsim Yazmayı Unutmayın");
  } else {
    if (storage === null) {
      userList.push(inputText);
      localStorage.setItem("userList", JSON.stringify(userList));
    } else {
      userList = JSON.parse(localStorage.getItem("userList"));
      userList.push(inputText);
      localStorage.setItem("userList", JSON.stringify(userList));
    }
  }
}
function Delete(item) {
  let deleteUser = JSON.parse(localStorage.getItem("userList"));
  deleteUser.splice(item, 1);
  localStorage.setItem("userList", JSON.stringify(deleteUser));
  Read();
}
function Edit(item) {
  let editUsers = JSON.parse(localStorage.getItem("userList"));
  nameListDOM.innerHTML = "";
  for (let i = 0; i < editUsers.length; i++) {
    if (i == item) {
      nameListDOM.innerHTML += `<div class="user-item">
            <div>
            <p>
                <i class="fa-solid fa-user"></i>
                <span>Kullanıcı : </span> ${getUserList[i]}
            </p>
            <input type="text" id="newName" placeholder="${editUsers[i]}"  />
            </div>
            <div class="buttons" onclick="Update(${i})">
                <button class="success" >
                    <i class="fa-solid fa-pen-to-square"></i> Güncelle
                </button>
                <button class="warning" onclick="Delete(${i})">
                    <i class="fa-solid fa-trash" ></i> Sil
                </button>
            </div>
        </div>
            `;
    } else {
      nameListDOM.innerHTML += `
        <div class="user-item">
            <p>
                <i class="fa-solid fa-user"></i>
                <span>Kullanıcı : </span> ${getUserList[i]}
            </p>
            <div class="buttons">
                <button class="primary" onclick="Update(${i})">
                    <i class="fa-solid fa-pen-to-square" ></i> Güncelle
                </button>
                <button class="danger" onclick="Delete(${i})">
                    <i class="fa-solid fa-trash" ></i> Sil
                </button>
            </div>
        </div>
                `;
    }
  }
}
function Update(item) {
  const updateUsers = JSON.parse(localStorage.getItem("userList"));
  updateUsers[item] = document.getElementById("newName").value;
  if (updateUsers[item] == "") {
    alert("Isim yazmayı unutma!");
  } else {
    localStorage.setItem("userList", JSON.stringify(updateUsers));
    Read();
  }
}
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  Create();
  Read();
  document.getElementById("form").reset();
});
document.addEventListener("DOMContentLoaded", () => {
  console.log(localStorage.getItem("userlist"));

  Read();
});
