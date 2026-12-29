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
//ADJUSTS THE SIDEBAR HEIGHT 
const header = document.querySelector("header");
function syncHeaderHeight() {
	if (!header) return;
	document.documentElement.style.setProperty("--header-height",`${header.offsetHeight}px`);
}
syncHeaderHeight();
window.addEventListener("resize", syncHeaderHeight);
//CHANGES TABS
const changeTab = document.querySelectorAll(".changeTab");
const changeable = document.querySelectorAll(".changeable");
changeTab.forEach((current)=> {
    current.addEventListener("click", (event)=> {
        let changeID = current.getAttribute("data-changeID");
        changeable.forEach((container)=> {
            let containerID = container.id;
            if (changeID === containerID) {
                changeTab.forEach((x)=>{
                    x.classList.remove("active");
                    event.target.classList.add("active");
                })
                container.classList.remove("inactive");
            } else {
                container.classList.add("inactive");
            }
        })
    });
})