let allOrgs = [];

// Fetch the org metadata
try {
  fetch('org_metadata.json')
  .then(response => response.json())
  .then(data => {
    allOrgs = data;
    renderMap(allOrgs);
  })}
catch {
  error => console.error('Error loading JSON:', error)}

function renderMap(orgs) {
  var map = L.map('map').setView([45.4, -75.7], 11.3);

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

  const orgList = document.getElementById('org-list');
  
  orgs.forEach(org => {
    if (Array.isArray(org.lat)) {
      org.lat.forEach((lat, index) => {
        const long = Array.isArray(org.long) ? org.long[index] : org.long;
        const marker = L.marker([lat, long]).addTo(map);
        marker.bindPopup(org.name + "<br>" + org.address[index]).openPopup();
      });
    }
    else if (org.lat) {
      const marker = L.marker([org.lat, org.long]).addTo(map);
      marker.bindPopup(org.name + "<br>" +  org.address).openPopup()      
    }
  })
}




