// JavaScript to dynamically load the navbar into the page
document.addEventListener('DOMContentLoaded', function() {
    fetch('file/navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar').innerHTML = data;
        })
        .catch(error => console.log('Error loading the navbar: ', error));

    fetch('file/footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer').innerHTML = data;
        })
        .catch(error => console.log('Error loading the navbar: ', error));
});


// Function to toggle between simple and advanced prediction modes
function toggleAdvanced(isAdvanced) {
    const simpleFields = document.getElementById('simpleFields');
    const advancedFields = document.getElementById('advancedFields');
    const simpleButton = document.getElementById('simpleButton');
    const advancedButton = document.getElementById('advancedButton');

    if (isAdvanced) {
        simpleFields.style.display = 'block';
        advancedFields.style.display = 'block';
        simpleButton.classList.remove('btn-primary');
        simpleButton.classList.add('btn-secondary');
        advancedButton.classList.remove('btn-secondary');
        advancedButton.classList.add('btn-primary');
    } else {
        simpleFields.style.display = 'block';
        advancedFields.style.display = 'none';
        simpleButton.classList.remove('btn-secondary');
        simpleButton.classList.add('btn-primary');
        advancedButton.classList.remove('btn-primary');
        advancedButton.classList.add('btn-secondary');
    }
}

function update_output() {
    // Get user input
    const houseSize = document.getElementById('houseSize').value;
    const numPeople = document.getElementById('numPeople').value;
    const numRooms = document.getElementById('numRooms').value;
    const heatingSystem = document.getElementById('heatingSystem') ? document.getElementById('heatingSystem').value : null;
    const acUsage = document.getElementById('acUsage') ? document.getElementById('acUsage').value : null;
    const workFromHome = document.getElementById('workFromHome') ? document.getElementById('workFromHome').value : 0;

    fetch('http://127.0.0.1:5000/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify({ houseSize: houseSize, numPeople: numPeople, numRooms: numRooms, heatingSystem: heatingSystem, acUsage: acUsage, workFromHome: workFromHome })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        document.getElementById('result').innerHTML = `<h3>Predicted Energy Consumption: ${data.data} kWh</h3>`;
    })
    .catch(error => console.error('Error:', error));

    // Display energy consumption
    
}

// Handle form submission
document.getElementById('energyForm').addEventListener('submit', function (event) {
    event.preventDefault();

    document.getElementById('energyForm').addEventListener('change', function (event) {
        event.preventDefault();
        update_output();
    });
    
    update_output();
});

