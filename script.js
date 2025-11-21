const itemsList = document.getElementById("itemsList");

function addItem() {
    let type = document.getElementById("itemType").value;
    let name = document.getElementById("itemName").value;
    let location = document.getElementById("itemLocation").value;
    let description = document.getElementById("itemDescription").value;
    let contact = document.getElementById("itemContact").value;

    let userPhotoFile = document.getElementById("userPhoto").files[0];
    let itemPhotoFile = document.getElementById("itemPhoto").files[0];

    if (!name || !location || !description || !contact) {
        alert("Please fill all fields!");
        return;
    }

    // create preview URLs
    let userPhotoURL = userPhotoFile ? URL.createObjectURL(userPhotoFile) : "";
    let itemPhotoURL = itemPhotoFile ? URL.createObjectURL(itemPhotoFile) : "";

    let div = document.createElement("div");
    div.className = "item";

    div.innerHTML = `
        <div style="display:flex; align-items:center; gap:15px;">
            ${userPhotoURL ? `<img src="${userPhotoURL}" class="user-photo">` : ""}
            <div>
                <p><span class="type-${type.toLowerCase()}">${type}</span> - ${name}</p>
                <p><span>Location:</span> ${location}</p>
                <p><span>Description:</span> ${description}</p>
                <p class="contact">📞 Contact: ${contact}</p>
            </div>
        </div>

        ${itemPhotoURL ? `<img src="${itemPhotoURL}" alt="Item Photo">` : ""}
    `;

    itemsList.prepend(div);

    // Clear fields
    document.getElementById("itemName").value = "";
    document.getElementById("itemLocation").value = "";
    document.getElementById("itemDescription").value = "";
    document.getElementById("itemContact").value = "";
    document.getElementById("userPhoto").value = "";
    document.getElementById("itemPhoto").value = "";
}
