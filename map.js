var map = L.map('map').setView([45.4, -75.7], 11.3);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

var marker = L.marker([45.25467862, -75.41350262]).addTo(map);
marker.bindPopup("Canada Green Building Council<br>100 Murray Street").openPopup();