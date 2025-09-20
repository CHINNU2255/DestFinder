function showFamousPlaces() { 
    let destination = document.getElementById("destination").value;
    let famousPlacesDiv = document.getElementById("famous-places");
    let transportButton = document.getElementById("check-transport");

    // Pass Django static path into JavaScript
    let staticPath = "{{ STATIC_URL }}images/";

    let places = {
        "tirupati": [{name: "Tirumala Temple", img: "tpty.jpg"}],
        "vijayawada": [{name: "Kanaka Durga Temple", img: "durga.jpg"}],
        "vizag": [{name: "RK Beach", img: "rkbeach.jpg"}],
        "amaravathi": [{name: "Dhyana Buddha Statue", img: "buddha.jpg"}],
        "araku": [{name: "Borra Caves", img: "borra.jpg"}]
    };

    if (destination in places) {
        famousPlacesDiv.innerHTML = places[destination].map(place => 
            `<div class='famous-place'>
                <img src='${staticPath}${place.img}' alt='${place.name}'>
                <div><strong>${place.name}</strong></div>
            </div>`).join('');
        famousPlacesDiv.style.display = "block";
        transportButton.style.display = "block";
    } else {
        famousPlacesDiv.innerHTML = "";
        famousPlacesDiv.style.display = "none";
        transportButton.style.display = "none";
    }
}