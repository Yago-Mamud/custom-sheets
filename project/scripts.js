const draggable = document.querySelectorAll(".draggable");
draggable.forEach((currentDragging)=>{ 
    //currentPointerId is so the code can know which card started which action
    let isDragging = false;
    let currentPointerId = null;
    //current box position
    let currentX = 0;
    let currentY = 0;
    currentDragging.addEventListener("pointerdown", (event)=> {
        if (isDragging) return;
        //prevents user from dragging by the <input>
        if (event.target.closest("input, textarea, select, button, [contenteditable='true']")) {
            return;
        }
        //makes so user can't drag with m2
        if (event.button !== 0 && event.pointerType === "mouse") return;
        isDragging = true;
        currentPointerId = event.pointerId;
        currentX = event.clientX;
        currentY = event.clientY;
        //this class has to come before the transform or the card is gonna flick
        currentDragging.classList.add("isDragging");
        //removing this will make so the card either flicks or gets positioned wrongfully when dragging
        currentDragging.style.transform = `translate(${currentX}px, ${currentY}px)`;
        //makes so the events keep pointing towards this card even if the cursor leaves it
        currentDragging.setPointerCapture(event.pointerId);
    });
    currentDragging.addEventListener("pointermove", (event)=> {
        if (!isDragging) return;
        //handles card movement
        currentX = event.clientX
        currentY = event.clientY 
        currentDragging.style.transform = (`translate(${currentX}px,${currentY}px)`)
    });
    currentDragging.addEventListener("pointerup",endDragging);
    currentDragging.addEventListener("pointercancel",endDragging);
    function endDragging(event) {
        if (!isDragging || event.pointerId !== currentPointerId) return;
        //drophandler has to be before isDragging removal. It will try to use dropHandler on the wrong position otherwise
        dropHandler(event);
        if (!isDragging) return;
        isDragging = false;
        if (currentDragging.hasPointerCapture(event.pointerId)) currentDragging.releasePointerCapture(event.pointerId);
        currentDragging.classList.remove("isDragging");
    };
    //Handles when an element is above a dropbox
    function dropHandler() {
        const area = currentDragging.getBoundingClientRect();
        //places a hitbox on the handler
        const pointX = area.left
        const pointY = area.top
        const elementsUnder = document.elementsFromPoint(pointX, pointY).find((current)=>{
            return current!==currentDragging && !currentDragging.contains(current)
        });
        const mainTarget = elementsUnder?.closest(".dropZone") ?? null;
        appendHandler(mainTarget);
    }
    //appends the card into the container
    function appendHandler(target) {
        currentX = 0
        currentY = 0
        currentDragging.style.transform = ""
        //prevents the card from being appended inside its own parent
        if (!target) return;
        if (target !== currentDragging.parentElement){
            const clone = currentDragging.cloneNode(true);
            clone.classList.remove("isDragging");
            clone.classList.remove("draggable");
            clone.style.transform = "";
            target.appendChild(clone);
        }
    }
});
/* W.I.P ignore
const submit = document.getElementById("submit");
const customForm = document.getElementById("customForm");
submit.addEventListener("click", () => {
    const inputs = customForm.querySelectorAll(".input");
    inputs.forEach((current)=> {
        console.log(current.value);
    });
});
*/