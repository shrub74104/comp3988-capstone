// JavaScript to dynamically load the navbar into the page
document.addEventListener('DOMContentLoaded', function() {
    fetch('navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar').innerHTML = data;
        })
        .catch(error => console.log('Error loading the navbar: ', error));

    fetch('footer.html')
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
    const workFromHome = document.getElementById('workFromHome') ? document.getElementById('workFromHome').value : null;

    // Calculate predicted energy consumption
    let predictedConsumption = (houseSize * 0.5) + (numPeople * 1.2) + (numRooms * 2);

    // Include advanced parameters if available
    if (heatingSystem && acUsage) {
        predictedConsumption += (heatingSystem === 'electric' ? 100 : 50) + 
                                (acUsage === 'high' ? 200 : acUsage === 'medium' ? 150 : 50) + 
                                (workFromHome * 0.1);
    }

    // Display energy consumption
    document.getElementById('result').innerHTML = `<h3>Predicted Energy Consumption: ${predictedConsumption.toFixed(2)} kWh</h3>`;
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

