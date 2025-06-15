// Send Location (driver)
function sendLocationToServer(id, lat, lon) {
    fetch('/location', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, lat, lon })
    })
    .then((res) => res.json()) 
    .then((msg) => console.log("Location updated!", msg))
    .catch((err) => console.error(err));

}

document.addEventListener("DOMContentLoaded", () => {
    // If we are on driver.html
    const sendBtn = document.getElementById("sendLocation");

    if (sendBtn) {
        sendBtn.onclick = () => {
            const id = document.getElementById("busId").value.trim();

            if (!id) {
                alert("Bus ID is required.");
                return;
            }

            if (navigator.geolocation) {
                setInterval(() => {
                    navigator.geolocation.getCurrentPosition((position) => {
                        const lat = position.coords.latitude;
                        const lon = position.coords.longitude;

                        sendLocationToServer(id, lat, lon);
                        console.log("Sent location!", lat, lon);
                    }, (error) => console.error(error));

                }, 5000);
            } else {
                alert("Geolocation is not supported.");
            }
        };
    }

    // If we are on map.html
    if (document.getElementById("map")) {
        // Initial view
        var map = L.map("map").setView([23.18, 77.43], 13);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

        // Define custom icon for buses
        var busIcon = L.icon({ 
            iconUrl: 'https://img.icons8.com/fluent/96/bus.png',
            iconSize: [50, 50],
            iconAnchor: [25, 50],
            popupAnchor: [0, -50],
        });

        // Store markers by busId
        var markers = {};

        // Update markers with server-side locations
        setInterval(function(){
            fetch('/location?id=' + Date.now()) 
                .then((res) => res.json()) 
                .then((locationList) => {
                    Object.entries(locationList).forEach(([id, location]) => {
                        if (markers[id]) {
                            // Update marker's position
                            markers[id].setLatLng([location.lat, location.lon]);
                            markers[id].setPopupContent(`Bus ${id}<br>Lat: ${location.lat}<br>Lon: ${location.lon}<br>Last updated: ${new Date(location.timestamp)}`);
                        } else {
                            // Create marker for new bus
                            markers[id] = L.marker([location.lat, location.lon], { icon: busIcon })
                                .addTo(map)
                                .bindPopup(`Bus ${id}<br>Lat: ${location.lat}<br>Lon: ${location.lon}<br>Last updated: ${new Date(location.timestamp)}`);
                        }
                    });
                })
                .catch((err) => console.error(err));

        }, 2000);
    }
});