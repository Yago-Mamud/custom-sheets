//SIDEBAR
const openSidebar = document.getElementById("openSidebar");
const sidebar = document.getElementById("sidebar");
let isSidebarActive = true;
openSidebar.addEventListener("click", ()=> {
    if (!isSidebarActive) {
        sidebar.classList.remove("disabled");
    } else {
        sidebar.classList.add("disabled");
    }
    isSidebarActive = !isSidebarActive
})
//
const header = document.querySelector("header");
function syncHeaderHeight() {
	if (!header) return;
	document.documentElement.style.setProperty("--header-height",`${header.offsetHeight}px`);
}
syncHeaderHeight();
window.addEventListener("resize", syncHeaderHeight);