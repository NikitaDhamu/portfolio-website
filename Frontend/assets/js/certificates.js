// Upload Button
document.querySelector(".upload-btn").addEventListener("click", () => {
   alert("Upload Certificate feature will be connected to Firebase Storage."); 
});

// Search Notes
const searchBox = document.querySelector(".search-box");

searchBox.addEventListener("keyup", () => {

    const search = searchBox.value.toLowerCase();

    const cards = document.querySelectorAll(".note-card");

    cards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        if(title.includes(search)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }

    });

});

// Action Buttons
const actionButtons = document.querySelectorAll(".actions button");

actionButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const icon = button.querySelector("i");

        if(icon.classList.contains("fa-eye")){
            alert("Preview feature will be added.");
        }

        if(icon.classList.contains("fa-download")){
            alert("Download feature will be connected.");
        }

        if(icon.classList.contains("fa-edit")){
            alert("Edit feature will be connected.");
        }

        if(icon.classList.contains("fa-trash")){

            if(confirm("Delete this note?")){

                button.closest(".note-card").remove();

            }

        }

    });

});