// JavaScript to dynamically load the navbar into the page
document.addEventListener('DOMContentLoaded', function() {
    fetch('/static/navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar').innerHTML = data;
        })
        .catch(error => console.log('Error loading the navbar: ', error));

    fetch('/static/footer.html')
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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ houseSize: houseSize, numPeople: numPeople, numRooms: numRooms, heatingSystem: heatingSystem, acUsage: acUsage, workFromHome: workFromHome })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        document.getElementById('result').innerHTML = `<h3>Predicted Energy Consumption: ${data.data} kWh</h3>`;
        document.getElementById('result').style.display = 'block'; // Show the result
    })
    .catch(error => console.error('Error:', error));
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

// Save data to localStorage
function saveDataToLocal() {
    const houseSize = document.getElementById('houseSize').value;
    const numPeople = document.getElementById('numPeople').value;
    const numRooms = document.getElementById('numRooms').value;
    const heatingSystem = document.getElementById('heatingSystem').value;
    const acUsage = document.getElementById('acUsage').value;
    const workFromHome = document.getElementById('workFromHome').value;

    const data = {
        houseSize: houseSize,
        numPeople: numPeople,
        numRooms: numRooms,
        heatingSystem: heatingSystem,
        acUsage: acUsage,
        workFromHome: workFromHome
    };

    localStorage.setItem('energyFormData', JSON.stringify(data));
}

// Load data from localStorage
function loadDataFromLocal() {
    const savedData = JSON.parse(localStorage.getItem('energyFormData'));
    if (savedData) {
        document.getElementById('houseSize').value = savedData.houseSize;
        document.getElementById('numPeople').value = savedData.numPeople;
        document.getElementById('numRooms').value = savedData.numRooms;
        document.getElementById('heatingSystem').value = savedData.heatingSystem;
        document.getElementById('acUsage').value = savedData.acUsage;
        document.getElementById('workFromHome').value = savedData.workFromHome;
    }
}

// Call this function when the page loads
document.addEventListener('DOMContentLoaded', loadDataFromLocal);

document.addEventListener('DOMContentLoaded', () => {
    updatePresetOptions();
    updateSummaryTable();
    updateBarChart();
});


// Save data on form submit
document.getElementById('energyForm').addEventListener('submit', saveDataToLocal);

// Clear all input fields and local storage
function clearAll() {
    // Clear form inputs
    document.getElementById('houseSize').value = '';
    document.getElementById('numPeople').value = '';
    document.getElementById('numRooms').value = '';
    document.getElementById('heatingSystem').value = 'none';  // Default value for select
    document.getElementById('acUsage').value = 'none';        // Default value for select
    document.getElementById('workFromHome').value = '';

    // Clear localStorage
    localStorage.removeItem('energyFormData');

    // Hide the result display
    document.getElementById('result').style.display = 'none';

    // Clear the result display (if needed)
    document.getElementById('result').innerHTML = '';
}

// Attach event listener to "Clear All" button
document.getElementById('clearAllButton').addEventListener('click', clearAll);

// Save preset to local storage
function savePreset() {
    const presetName = document.getElementById('presetName').value;
    
    // Check if preset name is provided
    if (!presetName) {
        alert("Please enter a preset name!");
        return;
    }

    // Get the predicted energy consumption from the result box
    const resultElement = document.getElementById('result');
    const predictedEnergy = resultElement.innerText.match(/\d+/); // Extract number from result text

    // If no energy prediction has been made, show a message to the user
    if (!predictedEnergy) {
        alert("Please predict the energy consumption first before saving your preset.");
        return;
    }

    // Create preset data object
    const houseSize = document.getElementById('houseSize').value;
    const numPeople = document.getElementById('numPeople').value;
    const numRooms = document.getElementById('numRooms').value;
    const heatingSystem = document.getElementById('heatingSystem').value;
    const acUsage = document.getElementById('acUsage').value;
    const workFromHome = document.getElementById('workFromHome').value;

    const presetData = {
        houseSize: houseSize,
        numPeople: numPeople,
        numRooms: numRooms,
        heatingSystem: heatingSystem,
        acUsage: acUsage,
        workFromHome: workFromHome,
        predictedEnergy: predictedEnergy[0] // Save the predicted energy
    };

    let presets = JSON.parse(localStorage.getItem('presets')) || {};
    presets[presetName] = presetData;

    localStorage.setItem('presets', JSON.stringify(presets));
    updatePresetOptions();
    updateSummaryTable();
    updateBarChart();
    
    // Clear the preset name input field
    document.getElementById('presetName').value = '';

    alert("Preset saved successfully!");
}



// Load preset data
function loadPreset(presetName) {
    const presets = JSON.parse(localStorage.getItem('presets'));
    if (presets && presets[presetName]) {
        const presetData = presets[presetName];
        document.getElementById('houseSize').value = presetData.houseSize;
        document.getElementById('numPeople').value = presetData.numPeople;
        document.getElementById('numRooms').value = presetData.numRooms;
        document.getElementById('heatingSystem').value = presetData.heatingSystem;
        document.getElementById('acUsage').value = presetData.acUsage;
        document.getElementById('workFromHome').value = presetData.workFromHome;
    }
}

// Populate the dropdown with saved presets
// Update the preset dropdown options
function updatePresetOptions() {
    const presetSelect = document.getElementById('presetSelect');
    presetSelect.innerHTML = '<option value="">Select a preset</option>'; // Clear current options

    const presets = JSON.parse(localStorage.getItem('presets')) || {};

    if (Object.keys(presets).length === 0) {
        // If no presets are found, return without adding options
        return;
    }

    for (const presetName in presets) {
        const option = document.createElement('option');
        option.value = presetName;
        option.textContent = presetName;
        presetSelect.appendChild(option);
    }
}


// Handle preset selection
document.getElementById('presetSelect').addEventListener('change', function () {
    const selectedPreset = this.value;
    if (selectedPreset) {
        loadPreset(selectedPreset);
    }
});

// Save preset on button click
document.getElementById('savePresetButton').addEventListener('click', savePreset);

// Update preset options on page load
document.addEventListener('DOMContentLoaded', updatePresetOptions);

// Delete selected preset from local storage
// Delete selected preset from local storage
function deletePreset() {
    const presetSelect = document.getElementById('presetSelect');
    const selectedPreset = presetSelect.value;

    if (!selectedPreset) {
        alert("Please select a preset to delete!");
        return;
    }

    let presets = JSON.parse(localStorage.getItem('presets')) || {};

    if (presets[selectedPreset]) {
        delete presets[selectedPreset]; // Delete preset from storage
        localStorage.setItem('presets', JSON.stringify(presets));
        
        updatePresetOptions(); // Update the preset dropdown
        updateSummaryTable();  // Update the table
        updateBarChart();      // Update the bar chart
        
        alert("Preset deleted successfully!");
    } else {
        alert("Preset not found!");
    }
}


// Update the summary table with saved presets and add edit functionality
function updateSummaryTable() {
    const presetTableBody = document.getElementById('presetSummaryTable').querySelector('tbody');
    presetTableBody.innerHTML = ''; // Clear previous entries

    const presets = JSON.parse(localStorage.getItem('presets')) || {};

    if (Object.keys(presets).length === 0) {
        presetTableBody.innerHTML = '<tr><td colspan="3">No presets available</td></tr>';
        return; // No presets, nothing to add
    }

    for (const presetName in presets) {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td><span class="preset-name-text">${presetName}</span></td>
            <td>${presets[presetName].predictedEnergy} kWh</td>
            <td>
                <button type="button" class="btn btn-sm btn-primary edit-button">Edit</button>
                <button type="button" class="btn btn-sm btn-success save-button" style="display: none;">Save</button>
                <button type="button" class="btn btn-sm btn-danger delete-button">Delete</button>
            </td>
        `;
        
        presetTableBody.appendChild(row);

        // Handle delete functionality
        const deleteButton = row.querySelector('.delete-button');
        deleteButton.addEventListener('click', () => {
            deletePreset(presetName);
        });

        // Existing edit functionality
        const editButton = row.querySelector('.edit-button');
        const saveButton = row.querySelector('.save-button');
        const presetNameText = row.querySelector('.preset-name-text');
        const presetNameInput = document.createElement('input'); // Create new input for editing
        presetNameInput.type = "text";
        presetNameInput.className = "form-control form-control-sm preset-name-input";
        presetNameInput.style.display = "none";
        presetNameInput.value = presetName;
        row.querySelector('td').appendChild(presetNameInput);

        editButton.addEventListener('click', () => {
            presetNameText.style.display = 'none';  
            presetNameInput.style.display = 'inline-block'; 
            editButton.style.display = 'none';
            saveButton.style.display = 'inline-block';
        });

        saveButton.addEventListener('click', () => {
            const newPresetName = presetNameInput.value.trim();
            if (newPresetName && newPresetName !== presetName) {
                updatePresetName(presetName, newPresetName);
                updateSummaryTable();  
                updatePresetOptions(); 
                updateBarChart();      
            }
            presetNameText.textContent = newPresetName;  
            presetNameText.style.display = 'inline';     
            presetNameInput.style.display = 'none';      
            saveButton.style.display = 'none';
            editButton.style.display = 'inline-block';
        });
    }
}





// Function to update the preset name in local storage
function updatePresetName(oldName, newName) {
    let presets = JSON.parse(localStorage.getItem('presets')) || {};
    
    if (presets[oldName]) {
        presets[newName] = presets[oldName];  // Copy data to the new name
        delete presets[oldName];              // Delete the old preset
        localStorage.setItem('presets', JSON.stringify(presets)); // Save changes
    }
}

// Function to delete the single preset in local storage
function deletePreset(presetName) {
    let presets = JSON.parse(localStorage.getItem('presets')) || {};

    if (presets[presetName]) {
        delete presets[presetName]; // Remove the specific preset
        localStorage.setItem('presets', JSON.stringify(presets)); // Save the updated presets

        // Update the UI
        updatePresetOptions();  // Update the preset dropdown
        updateSummaryTable();   // Update the summary table
        updateBarChart();       // Update the bar chart

        alert(`Preset '${presetName}' has been deleted.`);
    }
}



let barChart;

// Update the bar chart with saved presets
function updateBarChart() {
    const ctx = document.getElementById('energyBarChart').getContext('2d');

    const presets = JSON.parse(localStorage.getItem('presets')) || {};
    const presetNames = Object.keys(presets);
    const energyValues = presetNames.map(presetName => presets[presetName].predictedEnergy);

    // If no presets, clear the chart
    if (presetNames.length === 0) {
        if (barChart) {
            barChart.destroy(); // Clear any existing chart
        }
        return;
    }

    // Destroy previous chart before creating a new one
    if (barChart) {
        barChart.destroy();
    }

    barChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: presetNames,
            datasets: [{
                label: 'Predicted Energy Consumption (kWh)',
                data: energyValues,
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}



// Ensure all DOM elements are loaded before attaching event listeners
document.addEventListener('DOMContentLoaded', () => {
    const deleteAllButton = document.getElementById('deleteAllPresetsButton');
    if (deleteAllButton) {
        deleteAllButton.addEventListener('click', deleteAllPresets);
        console.log("Delete All Presets button event listener attached");
    }
});

function deleteAllPresets() {
    console.log("Delete All Presets button clicked");
    const confirmation = confirm("Are you sure you want to delete all presets? This action cannot be undone.");

    if (confirmation) {
        localStorage.removeItem('presets'); // Remove all presets from localStorage
        updatePresetOptions();  // Clear the preset dropdown
        updateSummaryTable();   // Clear the summary table
        updateBarChart();       // Clear the bar chart
        alert("All presets have been deleted.");
    }
}


