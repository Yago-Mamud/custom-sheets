const draggable = document.querySelectorAll(".draggable");
draggable.forEach((currentDragging)=>{ 
    //currentPointerId is required so it wont glitch out
    //currentPointerId is so the code can know which card started which action
    let isDragging = false;
    let currentPointerId = null;
    //distance between pointer and the upper left corner of the card
    let offsetX = 0;
    let offsetY = 0;
    //current box position
    let currentX = 0;
    let currentY = 0;
    currentDragging.addEventListener("pointerdown", (event)=> {
        if (isDragging) return;
        //makes sure the user is clicking on the handler
        if (!event.target.closest(".handler")) return;
        isDragging = true;
        currentPointerId = event.pointerId;
        //finds the actual position of the card before applying position: fixed in css
        const rect = currentDragging.getBoundingClientRect();
        currentX = rect.left;
        currentY = rect.top;
        //
        offsetX = event.clientX - rect.left;
        offsetY = event.clientY - rect.top;
        //fixes the current position, which prevents flicking
        currentDragging.style.transform = `translate(${currentX}px, ${currentY}px)`;
        //makes so the events keep pointing towards this card even if the cursor leaves it
        currentDragging.setPointerCapture(event.pointerId);
        currentDragging.classList.add("isDragging");
    });
    currentDragging.addEventListener("pointermove", (event)=> {
        if (!isDragging) return;
        //handles card movement
        currentX = event.clientX - offsetX;
        currentY = event.clientY - offsetY;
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
        const pointY = area.top + area.height/2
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
            target.appendChild(currentDragging);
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