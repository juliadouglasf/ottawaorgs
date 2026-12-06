let allOrgs = [];

// Fetch the org metadata
try {
  fetch('org_metadata.json')
  .then(response => response.json())
  .then(data => {
    allOrgs = data;
    renderOrgs(allOrgs);
    prepCategories(); 
  })}
catch {
  error => console.error('Error loading JSON:', error)}

function renderOrgs(orgs) {
  const orgList = document.getElementById('org-list');
  orgList.innerHTML = ''; // Clear the current list

  if (orgs.length === 0) {
    orgList.innerHTML = '<p>No organizations found matching your search.</p>';
    return;
  }

  orgs.forEach(org => {
    const div = document.createElement('div');
    div.className = 'org-card';
    div.innerHTML = `
      <h3>${org.name}</h3>
      <p>${org.description}</p>`;

    orgList.appendChild(div);
  });
}

// Handle filter clicks
function prepCategories() {
    const categoryButtons = document.querySelectorAll('.category-button');

    categoryButtons.forEach(button => {
      button.addEventListener('click', () => {
        const categoryValue = button.getAttribute('data-view');

        const filtered = allOrgs.filter(org => org.category === categoryValue);
        console.log(filtered);
        renderOrgs(filtered);
      });
    });
}