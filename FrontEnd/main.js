//Get the token stored in localStorage
const token = localStorage.getItem("token");

//Init category index for the filter
let categoryIndex = 0;

//Check if a token is stored in localStorage. If a token, hide the filter buttons and show the button that opens the modal on click.
if (token) {
    getWorks().then(result => fillModalGallery(result));
    getCategories().then(result => fillModalCategories(result));
    document.querySelector(".display-modal").style.display = null;
    document.querySelector(".category").style.display = "none";
}

//Init first display of works and categories
getWorks().then(result => fillGallery(result));
getCategories().then(result => fillCategories(result));

const modalContainer = document.querySelector(".modal");
const mainModal = document.querySelector(".main-modal");
const addWorkModal = document.querySelector(".add-work-modal");

//Close the modal when the user clicks outside of it
window.onclick = (event) => {
    if (event.target === modalContainer) {
        modalContainer.style.display = "none";
    }
};

//Get the button '.display-modal' and add an event triggering on click to make it open the modal on click
const btnDisplayModal = document.querySelector(".display-modal");

btnDisplayModal.addEventListener("click", function() {
    modalContainer.style.display = null;
})

//Get the X shaped button '.close-modal' and add an event triggering on click to make it close the modal
const btnCloseModal = document.querySelectorAll(".close-modal");

btnCloseModal.forEach(btn => {
    btn.addEventListener("click", function(){
        document.querySelector(".modal").style.display = "none";
    })
})

//Get the arrow shaped button '.back-main-modal' and add an event triggering on click to make it go back tothe main modal
const btnBackMainModal = document.querySelector(".back-main-modal");

btnBackMainModal.addEventListener("click", function(){
    mainModal.style.display = null;
    addWorkModal.style.display = "none";
})

//Get the "Ajouter une photo" button '.btn-add-photo' and add an event triggering on click to make it display the add work modal
const btnAddPhoto = document.querySelector(".btn-add-photo");

btnAddPhoto.addEventListener("click", function(){
    mainModal.style.display = "none";
    addWorkModal.style.display = null;
})

//Get all form's inputs and its button from the add work modal. 
//Add an event triggering on change for all inputs that calls isFormFilled() and an event triggering on click for the button that calls setWork()
const addFormPhoto = document.getElementById("input-image-upload"); //Add Image input
const addFormTitle = document.getElementById("title"); //Add title input
const addFormSelect = document.getElementById("category"); //Add category input
const addWorkBtn = document.querySelector(".add-work-button"); // "Valider" button

addFormPhoto.addEventListener("change", function(){
    displayAddWorkPhoto();
    isFormFilled();
})

addFormTitle.addEventListener("change", function(){ 
    isFormFilled();
});

addFormSelect.addEventListener("change", function(){
    isFormFilled();
});;

addWorkBtn.addEventListener("click", function(){
    setWork();
});

//Get the "+ Ajouter photo" button '.btn-image-upload' and add an event triggering on click for the button that simulate a click on the input file field (which is hidden)
const btnUploadImage = document.getElementById("btn-image-upload");

btnUploadImage.addEventListener("click", function(){
    addFormPhoto.click();
})

//Create 3 boolean, 1 for each input field of the add work form. If a field is not empty, set its related boolean to true, else set it to false
//If all 3 booleans are true, enable the "Valider" button '.add-work-button', set its background color to green and return true
//Else disable it, set its background color to gray and return false
function isFormFilled(){
    const isPhotoFilled = addFormPhoto.files[0] !== undefined ? true : false;
    const isTitleFilled = addFormTitle.value !== "" ? true : false; 
    const isCategoryFilled = addFormSelect.value !== "" ? true : false; 

    if (isCategoryFilled && isTitleFilled && isPhotoFilled){
        addWorkBtn.style.backgroundColor = "#1d6154";
        addWorkBtn.disabled = false;

        return true;
    }
    else{
        addWorkBtn.style.backgroundColor = "#a7a7a7";
        addWorkBtn.disabled = true;

        return false
    }
}

//Check if the input file is empty. If it's not, display it and hide the other elements.
function displayAddWorkPhoto(){
    const file = addFormPhoto.files[0]
    const fileType = file.type;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];

    if(!file || !allowedTypes.includes(fileType)){
        addFormPhoto.value = '';
    }
    else{
        const img = document.createElement("img");
        img.src = URL.createObjectURL(file);
        img.classList.add("uploaded-image");

        const beforeImageUpload = document.querySelector(".before-image-upload");
        beforeImageUpload.style.display = "none";

        const addPhotoWrapper = document.querySelector(".add-photo-wrapper");
        addPhotoWrapper.style.padding = "0px";
        addPhotoWrapper.appendChild(img);
    }
}

//Display works from the fetch request result as parameter
function fillGallery(result){
    const gallery = document.querySelector(".gallery");
    gallery.innerHTML = "";

    result.forEach(e => {
        //Display work according to chosen filter
        if(e.category.id == categoryIndex || categoryIndex == 0){
            let imageUrl = e.imageUrl;
            let title = e.title;

            let work = document.createElement("figure");
            let image = document.createElement("img");
            let caption = document.createElement("figcaption")

            image.src = imageUrl;
            caption.innerHTML = title;

            work.appendChild(image);
            work.appendChild(caption);
            work.setAttribute("work-id", e.id)

            gallery.appendChild(work);
        } 
    });
}

//Display works in the modal gallery from the fetch request result as parameter and add a delete button on each of them
function fillModalGallery(result){
    const modalGallery = document.querySelector(".modal-gallery");
    modalGallery.innerHTML = "";

    result.forEach(e => {
        let imageUrl = e.imageUrl;
        let deleteIconUrl = "assets/icons/trashcan.svg";

        let work = document.createElement("div");
        let image = document.createElement("img");
        let deleteIcon = document.createElement("img");

        image.src = imageUrl;
        deleteIcon.src = deleteIconUrl;
        deleteIcon.classList.add("delete-icon");
        deleteIcon.setAttribute("work-id", e.id)

        work.appendChild(image);
        work.appendChild(deleteIcon);
        work.setAttribute("work-id", e.id)
        work.classList.add("modal-work");

        modalGallery.appendChild(work);
    })

    const btnDeleteWork = document.querySelectorAll(".delete-icon");

    btnDeleteWork.forEach(btn => {
        btn.addEventListener("click", function(event) {
            deleteWork(btn);
        });
    });
}

//Display all categories in the gallery from the fetch request result as parameter
//Add an event triggering on click on each of them to refresh the gallery
function fillCategories(result){
    const categoriesList = document.querySelector(".category");

    result.forEach(e => {
        const btn = document.createElement("button");
        btn.id = e.id;
        btn.innerHTML = e.name;
        btn.classList.add("button", "filter-button");

        categoriesList.appendChild(btn);
    })

    const filterButtons = document.querySelectorAll(".filter-button");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", function(){
            categoryIndex = btn.id;
                
            changeButtonFocus(btn);
            getWorks().then(result => fillGallery(result));
        })
    })
}

//Display all categories in the modal select input from the fetch request result as parameter
function fillModalCategories(result){
    const datalist = document.querySelector("select");
    result.forEach(e => {
        let category = e.name;

        let option = document.createElement("option");

        option.value = category;
        option.innerHTML = category;
        option.setAttribute("data-id", e.id)

        datalist.appendChild(option);
    })
}

//Change style to put focus on the chosen filter
function changeButtonFocus(button){
    document.querySelector(".button_focus").classList.remove("button_focus");
    button.classList.add("button_focus");
}

//Reset the photo wrapper from the form in the add work modal.
function resetForm(){
    const form = document.getElementById("form-post-new-work")
    form.reset();

    const img = document.querySelector(".uploaded-image");
    img.remove()

    const beforeImageUpload = document.querySelector(".before-image-upload");
    beforeImageUpload.style.display = null;

    const addPhotoWrapper = document.querySelector(".add-photo-wrapper");
    addPhotoWrapper.style.padding = "30px 0px";

    addWorkBtn.style.backgroundColor = "#a7a7a7";
    addWorkBtn.disabled = true;
}

//Send a fetch request to server to get all works
async function getWorks(){
    try{
        const response = await fetch("http://localhost:5678/api/works");
        const result = await response.json();

        return result;
    }
    catch (error){
        console.error(error);
    }
}

//Send a fetch request to server to get all categories
async function getCategories() {
    try{
        const response = await fetch("http://localhost:5678/api/categories");
        const result = await response.json();

        return result;
    }
    catch (error){
        console.error(error);
    }
}

//Send a fetch request to server to post a new work
async function setWorkInDB(newWork){
    try {
        const formData = new FormData();
        formData.append("image", newWork.image);
        formData.append("title", newWork.title);
        formData.append("category", parseInt(newWork.categoryId));

        const response = await fetch("http://localhost:5678/api/works", {
            method: "POST",
            headers: {
                'Authorization': 'Bearer ' + token
            },
            body: formData
        })
    } 
    catch (error) {
        console.log(error);  
    }
}

//Call setWorkInDB() and refresh works displayed in the main gallery and the modal gallery
async function setWork(){
    if (token && isFormFilled()){
        const newWork = {
            image: addFormPhoto.files[0],
            title: addFormTitle.value,
            categoryId: addFormSelect.options[addFormSelect.selectedIndex].dataset.id
        }

        setWorkInDB(newWork).then(function(){ 
            getWorks().then(result => {
                fillGallery(result),
                fillModalGallery(result),
                resetForm()
            });
        })
    }
    else{
        return;
    }
}

//Send a fetch request to server to delete a work
async function deleteWorkFromDB(id){
    try{
        const response = await fetch("http://localhost:5678/api/works/" + id, {
            method: "DELETE",
            headers: {
                'Content-type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        });

        return response;
    }
    catch (error){
        console.log(error)
    }
}

//Call deleteWorkFromDB() and delete selected work in the main gallery and the modal gallery
function deleteWork(btn){
    let id = btn.getAttribute("work-id");
    
    if(token){
        deleteWorkFromDB(id).then(function(){
            const works = document.querySelectorAll('[work-id = "' + id + '"]')

            works.forEach(work => {
                work.style.display = "none";
            })
        });
    }
}