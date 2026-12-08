const pinpoints = document.querySelectorAll(".pinpoint");

pinpoints.forEach(path => {
    path.addEventListener("click", () => {
      const pinpointID = path.getAttribute("id");
      //console.log(pinpointID);
      fetchData(pinpointID);
    });
});

async function fetchData(pinpointID) {

    const apiEndpoint = "https://btbhmufmh7.execute-api.eu-north-1.amazonaws.com/v1/" + pinpointID;

    fetch(apiEndpoint)
        .then(response => response.json())
        .then(data => {
            populateModal(data);
        })
        .catch(error => {
            console.error("An internal error occurred.");
            console.error(error);
        });

}

function populateModal(data) {

    console.log(data);

    //data = data[0];

    const container = document.createElement("div");
    container.id = "container";

    const modal = document.createElement("div");
    modal.id = "modal";

    /* const modal_wrapper = document.createElement("div");
    modal_wrapper.id = "modal_wrapper"; */

    const content = document.createElement("div");
    content.id = "content";

    content.style.display = "flex";

    const text = document.createElement("div");
    text.id = "text";

    const header = document.createElement("div");
    header.id = "header";

    const jp_label = document.createElement("div");
    jp_label.id = "jp_label";

    const info = document.createElement("div");
    info.id = "info";

    const vector = document.createElement("div");
    vector.id = "vector";

    text.style.display = "flex";

    info.style.display = "flex";
    info.style.flexDirection = "column";
    info.style.justifyContent = "space-evenly"

    text.appendChild(info);
    header.appendChild(jp_label);
    modal.appendChild(header);
    content.appendChild(text);
    content.appendChild(vector);
    modal.appendChild(content);
    container.appendChild(modal);

/*     const modalBox = document.createElement("div");
    modalBox.classList.add("modal");

    const modalContent = document.createElement("div");
    modalContent.classList.add("modal-content");

    const modalVector = document.createElement("div");
    modalVector.classList.add("modal-vector"); */

    const stars = "★".repeat(data.rating) + "☆".repeat(5 - data.rating);

    const featuresArr = data.features;
    console.log(featuresArr);
    const featuresList = JSON.parse(featuresArr).join(", ");

    async function getSVGContent() {
        const response = await fetch("resources/" + data.vector);
        return await response.text();
    }

    const extractFromPromise = async () => {
        let svgContent = await getSVGContent();
        svgContent = svgContent.replace('<path', '<path id="vectorPath"');
        return svgContent;
    }

    extractFromPromise().then(result => {

        data.vector = result;
        vector.innerHTML = data.vector;

        jp_label.innerHTML = `<h2>${data.name_jp}</h2>`;
        const name = document.createElement('h1');
        name.innerHTML = data.name;
        header.insertBefore(name, jp_label);

        info.innerHTML = `
        <p>${data.description}</p>

        <h3>DIFFICULTY RATING: <span style="color: #E2C044">${stars}</span></h3>
        <h3>LENGTH: ${data.length} km</h3>
        <h3>STANDARD PASSAGE TIME: ${data.std_time} min</h3>
        <h3>KEY FEATURES: ${featuresList}</h3>
        <h3>HOME TURF: ${data.home_turf}</h3>
        <div>
            <a href="${data.download}" target="_blank">Download AC Track</a>
            <a href="${data.street_view}" target="_blank">Explore via Google Street View</a>
        </div>
        `;

        pinpoints.forEach(pinpoint => {
            pinpoint.style.cursor = "default";
            pinpoint.style.pointerEvents = "none";
        });

        document.body.appendChild(container);

        const path = document.getElementById("vectorPath");
        //console.log(path);

        const length = path.getTotalLength();

        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;

        document.getElementById("info").width = document.getElementById("header").clientWidth;
        console.log(document.getElementById("info").width);
        console.log(document.getElementById("header").clientWidth);
        
        setTimeout(() => {
            path.style.transition = "stroke-dashoffset 2s ease-in-out";
            path.style.strokeDashoffset = "0";
            container.style.opacity = "1";
        }, 100);
    
    });

    document.addEventListener("click", event => {
        if(!modal.contains(event.target)) {
            closeModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    function closeModal() {

        container.style.opacity = "0";
            
        setTimeout(() => {
            container.remove();
        }, 300);

        pinpoints.forEach(pinpoint => {
            pinpoint.style.cursor = "pointer";
            pinpoint.style.removeProperty("pointer-events");
        });
        
    }

}