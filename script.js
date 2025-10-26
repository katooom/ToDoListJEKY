// ===== AUTH =====
const regForm = document.getElementById("registerForm");
if(regForm){
  regForm.addEventListener("submit", e=>{
    e.preventDefault();
    const user = document.getElementById("regUser").value;
    const pass = document.getElementById("regPass").value;
    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);
    alert("Registered successfully!");
    window.location.href="index.html";
  });
}

const loginForm = document.getElementById("loginForm");
if(loginForm){
  loginForm.addEventListener("submit", e=>{
    e.preventDefault();
    const user = document.getElementById("loginUser").value;
    const pass = document.getElementById("loginPass").value;
    if(user===localStorage.getItem("user") && pass===localStorage.getItem("pass")){
      localStorage.setItem("todoUser", user);
      window.location.href="dashboard.html";
    } else alert("Invalid username or password!");
  });
}

// ===== DASHBOARD =====
document.addEventListener("DOMContentLoaded",()=>{
  const menuBtn=document.getElementById("menuBtn");
  const sideMenu=document.getElementById("sideMenu");
  const homeBtn=document.getElementById("homeBtn");
  const logoutBtn=document.getElementById("logoutBtn");
  const addBtn=document.getElementById("addBtn");
  const taskInput=document.getElementById("taskInput");
  const prioritySelect=document.getElementById("prioritySelect");
  const taskList=document.getElementById("taskList");
  const completedBtn=document.getElementById("completedBtn");
  const trashBtn=document.getElementById("trashBtn");
  const completedPopup=document.getElementById("completedPopup");
  const trashPopup=document.getElementById("trashPopup");
  const completedList=document.getElementById("completedList");
  const trashList=document.getElementById("trashList");
  const closeCompleted=document.getElementById("closeCompleted");
  const closeTrash=document.getElementById("closeTrash");
  const dateDisplay=document.getElementById("dateDisplay");
  const timeDisplay=document.getElementById("timeDisplay");

  let tasks=[];
  let completed=[];
  let trash=[];

  // Sidebar toggle
  menuBtn.addEventListener("click",()=>sideMenu.classList.toggle("show"));

  // Home
  homeBtn.addEventListener("click",()=>{
    sideMenu.classList.remove("show");
    completedPopup.classList.add("hidden");
    trashPopup.classList.add("hidden");
  });

  // Logout
  logoutBtn.addEventListener("click",()=>window.location.href="index.html");

  // Add Task
  addBtn.addEventListener("click",()=>{
    const text=taskInput.value.trim();
    const priority=prioritySelect.value;
    if(!text)return;
    const li=document.createElement("li");
    li.textContent=`${text} [${priority}]`;

    const doneBtn=document.createElement("button");
    doneBtn.textContent="✓";
    doneBtn.onclick=()=>{
      completedList.appendChild(li);
      doneBtn.remove(); delBtn.remove();
    };

    const delBtn=document.createElement("button");
    delBtn.textContent="🗑️";
    delBtn.onclick=()=>trashList.appendChild(li);

    li.appendChild(doneBtn);
    li.appendChild(delBtn);
    taskList.appendChild(li);
    taskInput.value="";
  });

  // Completed popup
  completedBtn.addEventListener("click",()=>{
    sideMenu.classList.remove("show");
    completedPopup.classList.remove("hidden");
  });
  closeCompleted.addEventListener("click",()=>completedPopup.classList.add("hidden"));

  // Trash popup
  trashBtn.addEventListener("click",()=>{
    sideMenu.classList.remove("show");
    trashPopup.classList.remove("hidden");
  });
  closeTrash.addEventListener("click",()=>trashPopup.classList.add("hidden"));

  // Date & Time
  setInterval(()=>{
    const now=new Date();
    dateDisplay.textContent=now.toLocaleDateString();
    timeDisplay.textContent=now.toLocaleTimeString();
  },1000);
});
