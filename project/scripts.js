//SIDEBAR
const openSidebar = document.getElementById("openSidebar");
const sidebar = document.getElementById("sidebar");
let isSidebarActive = false;
openSidebar.addEventListener("click", ()=> {
    if (!isSidebarActive) {
        sidebar.classList.remove("disabled");
    } else {
        sidebar.classList.add("disabled");
    }
    isSidebarActive = !isSidebarActive
})
//