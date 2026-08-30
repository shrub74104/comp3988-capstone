// Function to dynamically load the navbar into the #navbar div
function loadNavbar() {
    fetch('/static/navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar').innerHTML = data;
        })
        .catch(error => {
            console.error('Error loading navbar:', error);
        });
}

// Function to dynamically load the footer into the #footer div
function loadFooter() {
    fetch('/static/footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer').innerHTML = data;
        })
        .catch(error => {
            console.error('Error loading footer:', error);
        });
}

// Call the loadNavbar and loadFooter functions when the page loads
document.addEventListener('DOMContentLoaded', () => {
    loadNavbar();
    loadFooter();
});

// Variables to hold presets for residential and commercial modes
let residentialPresets = JSON.parse(localStorage.getItem('residentialPresets')) || [];
let commercialPresets = JSON.parse(localStorage.getItem('commercialPresets')) || [];
let isCommercialMode = false; // Tracks current mode
let residentialBarChart, commercialBarChart; // Variables to hold the bar charts

// Toggle between residential and commercial mode
function toggleCommercial(isCommercial) {
    const residentialForm = document.getElementById('residentialForm');
    const commercialForm = document.getElementById('commercialForm');
    const residentialButton = document.getElementById('residentialButton');
    const commercialButton = document.getElementById('commercialButton');
    const heroSection = document.querySelector('.hero-section');

    isCommercialMode = isCommercial;

    if (isCommercial) {
        residentialForm.style.display = 'none';
        commercialForm.style.display = 'block';
        residentialButton.classList.remove('btn-primary');
        residentialButton.classList.add('btn-secondary');
        commercialButton.classList.remove('btn-secondary');
        commercialButton.classList.add('btn-primary');
        heroSection.style.backgroundImage = "url('/static/images/commercial.jpg')";
        updateCommercialSummaryTable();
        updateCommercialBarChart();
    } else {
        residentialForm.style.display = 'block';
        commercialForm.style.display = 'none';
        residentialButton.classList.remove('btn-secondary');
        residentialButton.classList.add('btn-primary');
        commercialButton.classList.remove('btn-primary');
        commercialButton.classList.add('btn-secondary');
        heroSection.style.backgroundImage = "url('/static/images/houses_on_hill.jpg')";
        updateResidentialSummaryTable();
        updateResidentialBarChart();
    }
}

// Add event listeners for form submissions
document.getElementById('residentialForm').addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent form from refreshing the page
    updateResidentialOutput();
});

document.getElementById('commercialForm').addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent form from refreshing the page
    updateCommercialOutput();
});

// Update residential output by fetching prediction from the Python backend
function updateResidentialOutput() {
    const typeHousingUnit = document.getElementById('typeHousingUnitResidential').value;
    const yearMadeRange = document.getElementById('yearMadeRangeResidential').value;
    const houseSize = document.getElementById('sqftResidential').value;
    const numPeople = document.getElementById('householdSizeResidential').value;
    const stories = document.getElementById('storiesResidential').value;
    const bedrooms = document.getElementById('bedroomsResidential').value;
    const hdd65 = document.getElementById('hdd65Residential').value;
    const cdd65 = document.getElementById('cdd65Residential').value;
    const windows = document.getElementById('numWindowsResidential').value;
    const typeGlass = document.getElementById('typeGlassResidential').value;
    const wallType = document.getElementById('wallTypeResidential').value;
    const roofType = document.getElementById('roofTypeResidential').value;
    const fuelHeat = document.getElementById('fuelHeatResidential').value;
    const equipm = document.getElementById('equipmResidential').value;
    const acEquipm = document.getElementById('acEquipmResidential').value;
    const dishwash = document.getElementById('dishwashResidential').value;
    const numFridges = document.getElementById('numFrigResidential').value;
    const numPCs = document.getElementById('numPCResidential').value;
    const numTVs = document.getElementById('numTVResidential').value;
    const attic = document.getElementById('atticResidential').value;
    const solarPanels = document.getElementById('solarPanelsResidential').value;

    // Send data to the Python backend via a POST request
    fetch('/api/predict/residential', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            typeHousingUnit, yearMadeRange, houseSize, numPeople, stories, bedrooms, hdd65, cdd65,
            windows, typeGlass, wallType, roofType, fuelHeat, equipm, acEquipm, dishwash,
            numFridges, numPCs, numTVs, attic, solarPanels
        }),
    })
    .then(response => response.json())
    .then(data => {
        const predictedEnergy = data.predictedEnergy;
        document.getElementById('residentialResult').innerHTML = `<h3>Predicted Residential Energy Consumption: ${predictedEnergy.toFixed(2)} kWh</h3>`;
        document.getElementById('residentialResult').style.display = 'block';
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred while fetching the prediction.');
    });
}


// Update commercial output by fetching prediction from the Python backend
function updateCommercialOutput() {
    const freestn = document.getElementById('freestnCommercial').value;
    const sqft = document.getElementById('sqftCommercial').value;
    const nfloor = document.getElementById('nfloorCommercial').value;
    const cendiv = document.getElementById('cendivCommercial').value;
    const pba = document.getElementById('pbaCommercial').value;
    const yrcon = document.getElementById('yrconCommercial').value;
    const ht1 = document.getElementById('ht1Commercial').value;
    const cool = document.getElementById('coolCommercial').value;
    const watr = document.getElementById('watrCommercial').value;
    const wlcns = document.getElementById('wlcnsCommercial').value;
    const rfcns = document.getElementById('rfcnsCommercial').value;
    const rfcool = document.getElementById('rfcoolCommercial').value;
    const rftilt = document.getElementById('rftiltCommercial').value;
    const glsspc = document.getElementById('glsspcCommercial').value;
    const eqglss = document.getElementById('eqglssCommercial').value;
    const flceilht = document.getElementById('flceilhtCommercial').value;
    const renov = document.getElementById('renovCommercial').value;
    const mainht = document.getElementById('mainhtCommercial').value;


    // Send data to the Python backend via a POST request
    fetch('/api/predict/commercial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            freestn: freestn,
            sqft: sqft,
            nfloor: nfloor,
            cendiv: cendiv,
            pba: pba,
            yrcon: yrcon,
            ht1: ht1,
            cool: cool,
            watr: watr,
            wlcns: wlcns,
            rfcns: rfcns,
            rfcool: rfcool,
            rftilt: rftilt,
            glsspc: glsspc,
            eqglss: eqglss,
            flceilht: flceilht,
            renov: renov,
            mainht: mainht
        }),
    })
    .then(response => response.json())
    .then(data => {
        const predictedEnergy = data.predictedEnergy;
        document.getElementById('commercialResult').innerHTML = `<h3>Predicted Commercial Energy Consumption: ${predictedEnergy.toFixed(2)} kWh</h3>`;
        document.getElementById('commercialResult').style.display = 'block';
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred while fetching the prediction.');
    });
}



// Clear all inputs and results for Residential
document.getElementById('clearAllResidentialButton').addEventListener('click', clearAllResidential);

function clearAllResidential() {
    // Clear Residential form inputs
    document.getElementById('typeHousingUnitResidential').value = '';
    document.getElementById('yearMadeRangeResidential').value = '';
    document.getElementById('sqftResidential').value = '';
    document.getElementById('householdSizeResidential').value = ''; // num people
    document.getElementById('storiesResidential').value = '';
    document.getElementById('bedroomsResidential').value = '';
    document.getElementById('hdd65Residential').value = '';
    document.getElementById('cdd65Residential').value = '';
    document.getElementById('numWindowsResidential').value = '';
    document.getElementById('typeGlassResidential').value = '';
    document.getElementById('wallTypeResidential').value = '';
    document.getElementById('roofTypeResidential').value = '';
    document.getElementById('fuelHeatResidential').value = '';
    document.getElementById('equipmResidential').value = '';
    document.getElementById('acEquipmResidential').value = '';
    document.getElementById('dishwashResidential').value = '';
    document.getElementById('numFrigResidential').value = '';
    document.getElementById('numPCResidential').value = '';
    document.getElementById('numTVResidential').value = '';
    document.getElementById('atticResidential').value = '';
    document.getElementById('solarPanelsResidential').value = '';


    // Clear Residential result display
    document.getElementById('residentialResult').innerHTML = '';
    document.getElementById('residentialResult').style.display = 'none';
}


// Clear all inputs and results for Commercial
document.getElementById('clearAllCommercialButton').addEventListener('click', clearAllCommercial);

function clearAllCommercial() {
    // Clear Commercial form inputs
    document.getElementById('freestnCommercial').value = '';
    document.getElementById('sqftCommercial').value = '';
    document.getElementById('nfloorCommercial').value = '';
    document.getElementById('cendivCommercial').value = '';
    document.getElementById('pbaCommercial').value = '';
    document.getElementById('yrconCommercial').value = '';
    document.getElementById('ht1Commercial').value = '';
    document.getElementById('coolCommercial').value = '';
    document.getElementById('watrCommercial').value = '';
    document.getElementById('wlcnsCommercial').value = '';
    document.getElementById('rfcnsCommercial').value = '';
    document.getElementById('rfcoolCommercial').value = '';
    document.getElementById('rftiltCommercial').value = '';
    document.getElementById('glsspcCommercial').value = '';
    document.getElementById('eqglssCommercial').value = '';
    document.getElementById('flceilhtCommercial').value = '';
    document.getElementById('renovCommercial').value = '';
    document.getElementById('mainhtCommercial').value = '';

    // Clear Commercial result display
    document.getElementById('commercialResult').innerHTML = '';
    document.getElementById('commercialResult').style.display = 'none';
}


// Save preset for Residential and Commercial independently
document.getElementById('savePresetResidentialButton').addEventListener('click', saveResidentialPreset);
document.getElementById('savePresetCommercialButton').addEventListener('click', saveCommercialPreset);

// Save residential preset
function saveResidentialPreset() {
    const presetName = document.getElementById('presetNameResidential').value;
    if (!presetName) {
        alert("Please enter a preset name!");
        return;
    }
    const typeHousingUnit = document.getElementById('typeHousingUnitResidential').value;
    const yearMadeRange = document.getElementById('yearMadeRangeResidential').value;
    const houseSize = document.getElementById('sqftResidential').value;
    const numPeople = document.getElementById('householdSizeResidential').value;
    const stories = document.getElementById('storiesResidential').value;
    const bedrooms = document.getElementById('bedroomsResidential').value;
    const hdd65 = document.getElementById('hdd65Residential').value;
    const cdd65 = document.getElementById('cdd65Residential').value;
    const windows = document.getElementById('numWindowsResidential').value;
    const typeGlass = document.getElementById('typeGlassResidential').value;
    const wallType = document.getElementById('wallTypeResidential').value;
    const roofType = document.getElementById('roofTypeResidential').value;
    const fuelHeat = document.getElementById('fuelHeatResidential').value;
    const equipm = document.getElementById('equipmResidential').value;
    const acEquipm = document.getElementById('acEquipmResidential').value;
    const dishwash = document.getElementById('dishwashResidential').value;
    const numFridges = document.getElementById('numFrigResidential').value;
    const numPCs = document.getElementById('numPCResidential').value;
    const numTVs = document.getElementById('numTVResidential').value;
    const attic = document.getElementById('atticResidential').value;
    const solarPanels = document.getElementById('solarPanelsResidential').value;
    
    // Extract the predicted energy from the result element
    const resultElement = document.getElementById('residentialResult');
    const predictedEnergyMatch = resultElement.innerText.match(/([\d.]+) kWh/);
    const predictedEnergy = predictedEnergyMatch ? parseFloat(predictedEnergyMatch[1]) : 0;

    const presetData = {
        typeHousingUnit, yearMadeRange, houseSize, numPeople, stories, bedrooms, hdd65, cdd65,
            windows, typeGlass, wallType, roofType, fuelHeat, equipm, acEquipm, dishwash,
            numFridges, numPCs, numTVs, attic, solarPanels, predictedEnergy
    };

    residentialPresets.push({ presetName: presetName, data: presetData });
    localStorage.setItem('residentialPresets', JSON.stringify(residentialPresets));
    updateResidentialPresetOptions();
    updateResidentialSummaryTable();
    updateResidentialBarChart();
    alert("Residential preset saved successfully!");
}

// Save commercial preset
function saveCommercialPreset() {
    const presetName = document.getElementById('presetNameCommercial').value;
    if (!presetName) {
        alert("Please enter a preset name!");
        return;
    }

    const freestn = document.getElementById('freestnCommercial').value;
    const sqft = document.getElementById('sqftCommercial').value;
    const nfloor = document.getElementById('nfloorCommercial').value;
    const cendiv = document.getElementById('cendivCommercial').value;
    const pba = document.getElementById('pbaCommercial').value;
    const yrcon = document.getElementById('yrconCommercial').value;
    const ht1 = document.getElementById('ht1Commercial').value;
    const cool = document.getElementById('coolCommercial').value;
    const watr = document.getElementById('watrCommercial').value;
    const wlcns = document.getElementById('wlcnsCommercial').value;
    const rfcns = document.getElementById('rfcnsCommercial').value;
    const rfcool = document.getElementById('rfcoolCommercial').value;
    const rftilt = document.getElementById('rftiltCommercial').value;
    const glsspc = document.getElementById('glsspcCommercial').value;
    const eqglss = document.getElementById('eqglssCommercial').value;
    const flceilht = document.getElementById('flceilhtCommercial').value;
    const renov = document.getElementById('renovCommercial').value;
    const mainht = document.getElementById('mainhtCommercial').value;    


    // Extract the predicted energy from the result element
    const resultElement = document.getElementById('commercialResult');
    const predictedEnergyMatch = resultElement.innerText.match(/([\d.]+) kWh/);
    const predictedEnergy = predictedEnergyMatch ? parseFloat(predictedEnergyMatch[1]) : 0;

    const presetData = {
        freestn: freestn,
        sqft: sqft,
        nfloor: nfloor,
        cendiv: cendiv,
        pba: pba,
        yrcon: yrcon,
        ht1: ht1,
        cool: cool,
        watr: watr,
        wlcns: wlcns,
        rfcns: rfcns,
        rfcool: rfcool,
        rftilt: rftilt,
        glsspc: glsspc,
        eqglss: eqglss,
        flceilht: flceilht,
        renov: renov,
        mainht: mainht,
        predictedEnergy: predictedEnergy
    };

    commercialPresets.push({ presetName: presetName, data: presetData });
    localStorage.setItem('commercialPresets', JSON.stringify(commercialPresets));
    updateCommercialPresetOptions();
    updateCommercialSummaryTable();
    updateCommercialBarChart();
    alert("Commercial preset saved successfully!");
}

// Load residential preset data into the input fields
function loadResidentialPreset(presetName) {
    const residentialPresets = JSON.parse(localStorage.getItem('residentialPresets')) || [];

    const preset = residentialPresets.find(p => p.presetName === presetName);

    if (preset) {
        const presetData = preset.data;

        // Populate the residential input fields with the preset data
        document.getElementById('typeHousingUnitResidential').value = presetData.typeHousingUnit;
        document.getElementById('yearMadeRangeResidential').value = presetData.yearMadeRange;
        document.getElementById('sqftResidential').value = presetData.houseSize;
        document.getElementById('householdSizeResidential').value = presetData.numPeople;
        document.getElementById('storiesResidential').value = presetData.stories;
        document.getElementById('bedroomsResidential').value = presetData.bedrooms;
        document.getElementById('hdd65Residential').value = presetData.hdd65;
        document.getElementById('cdd65Residential').value = presetData.cdd65;
        document.getElementById('numWindowsResidential').value = presetData.windows;
        document.getElementById('typeGlassResidential').value = presetData.typeGlass;
        document.getElementById('wallTypeResidential').value = presetData.wallType;
        document.getElementById('roofTypeResidential').value = presetData.roofType;
        document.getElementById('fuelHeatResidential').value = presetData.fuelHeat;
        document.getElementById('equipmResidential').value = presetData.equipm;
        document.getElementById('acEquipmResidential').value = presetData.acEquipm;
        document.getElementById('dishwashResidential').value = presetData.dishwash;
        document.getElementById('numFrigResidential').value = presetData.numFridges;
        document.getElementById('numPCResidential').value = presetData.numPCs;
        document.getElementById('numTVResidential').value = presetData.numTVs;
        document.getElementById('atticResidential').value = presetData.attic;
        document.getElementById('solarPanelsResidential').value = presetData.solarPanels;

        // Display the saved predicted energy consumption
        document.getElementById('residentialResult').innerHTML = `<h3>Predicted Residential Energy Consumption: ${presetData.predictedEnergy} kWh</h3>`;
        document.getElementById('residentialResult').style.display = 'block'; // Show the result
    } else {
        console.log("No residential preset found for the selected preset name.");
    }
}

// Attach event listener to residential preset dropdown
document.getElementById('presetSelectResidential').addEventListener('change', function () {
    const selectedPreset = this.value;
    if (selectedPreset) {
        loadResidentialPreset(selectedPreset);
    }
});

// Load commercial preset data into the input fields
function loadCommercialPreset(presetName) {
    const commercialPresets = JSON.parse(localStorage.getItem('commercialPresets')) || [];

    const preset = commercialPresets.find(p => p.presetName === presetName);

    if (preset) {
        const presetData = preset.data;

        // Populate the commercial input fields with the preset data
        document.getElementById('freestnCommercial').value = presetData.freestn;
        document.getElementById('sqftCommercial').value = presetData.sqft;
        document.getElementById('nfloorCommercial').value = presetData.nfloor;
        document.getElementById('cendivCommercial').value = preset.data.cendiv;
        document.getElementById('pbaCommercial').value = preset.data.pba;
        document.getElementById('yrconCommercial').value = preset.data.yrcon;
        document.getElementById('ht1Commercial').value = preset.data.ht1;
        document.getElementById('coolCommercial').value = preset.data.cool;
        document.getElementById('watrCommercial').value = preset.data.watr;
        document.getElementById('wlcnsCommercial').value = preset.data.wlcns;
        document.getElementById('rfcnsCommercial').value = preset.data.rfcns;
        document.getElementById('rfcoolCommercial').value = preset.data.rfcool;
        document.getElementById('rftiltCommercial').value = preset.data.rftilt;
        document.getElementById('glsspcCommercial').value = preset.data.glsspc;
        document.getElementById('eqglssCommercial').value = preset.data.eqglss;
        document.getElementById('flceilhtCommercial').value = preset.data.flceilht;
        document.getElementById('renovCommercial').value = preset.data.renov;
        document.getElementById('mainhtCommercial').value = preset.data.mainht;
      

        // Display the saved predicted energy consumption
        document.getElementById('commercialResult').innerHTML = `<h3>Predicted Commercial Energy Consumption: ${presetData.predictedEnergy} kWh</h3>`;
        document.getElementById('commercialResult').style.display = 'block'; // Show the result
    } else {
        console.log("No commercial preset found for the selected preset name.");
    }
}

// Attach event listener to commercial preset dropdown
document.getElementById('presetSelectCommercial').addEventListener('change', function () {
    const selectedPreset = this.value;
    if (selectedPreset) {
        loadCommercialPreset(selectedPreset);
    }
});







// Update residential preset dropdown options
function updateResidentialPresetOptions() {
    const presetSelect = document.getElementById('presetSelectResidential');
    presetSelect.innerHTML = '<option value="">Select a preset</option>';
    residentialPresets.forEach(preset => {
        const option = document.createElement('option');
        option.value = preset.presetName;
        option.textContent = preset.presetName;
        presetSelect.appendChild(option);
    });
}

// Update commercial preset dropdown options
function updateCommercialPresetOptions() {
    const presetSelect = document.getElementById('presetSelectCommercial');
    presetSelect.innerHTML = '<option value="">Select a preset</option>';
    commercialPresets.forEach(preset => {
        const option = document.createElement('option');
        option.value = preset.presetName;
        option.textContent = preset.presetName;
        presetSelect.appendChild(option);
    });
}

// Function to update residential preset summary table and allow editing of preset names
function updateResidentialSummaryTable() {
    const presetTableBody = document.getElementById('presetSummaryTableResidential').querySelector('tbody');
    presetTableBody.innerHTML = ''; // Clear previous entries

    if (residentialPresets.length === 0) {
        presetTableBody.innerHTML = '<tr><td colspan="3">No presets available</td></tr>';
        return;
    }

    residentialPresets.forEach((preset, index) => {
        const row = document.createElement('tr');
        const presetNameText = document.createElement('span');
        presetNameText.className = "preset-name-text";
        presetNameText.textContent = preset.presetName;

        const presetNameInput = document.createElement('input');
        presetNameInput.type = "text";
        presetNameInput.className = "form-control form-control-sm preset-name-input";
        presetNameInput.style.display = "none";
        presetNameInput.value = preset.presetName;

        const editButton = document.createElement('button');
        editButton.className = 'btn btn-sm btn-primary';
        editButton.textContent = 'Edit';

        const saveButton = document.createElement('button');
        saveButton.className = 'btn btn-sm btn-success';
        saveButton.textContent = 'Save';
        saveButton.style.display = 'none';

        editButton.addEventListener('click', () => {
            presetNameText.style.display = 'none';
            presetNameInput.style.display = 'inline-block';
            editButton.style.display = 'none';
            saveButton.style.display = 'inline-block';
        });

        saveButton.addEventListener('click', () => {
            const newPresetName = presetNameInput.value.trim();
            if (newPresetName && newPresetName !== preset.presetName) {
                residentialPresets[index].presetName = newPresetName;
                localStorage.setItem('residentialPresets', JSON.stringify(residentialPresets));
                updateResidentialSummaryTable(); // Refresh the table
                updateResidentialPresetOptions();
                updateResidentialBarChart();
            }
        });

        const deleteButton = document.createElement('button');
        deleteButton.className = 'btn btn-sm btn-danger';
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => {
            residentialPresets.splice(index, 1);
            localStorage.setItem('residentialPresets', JSON.stringify(residentialPresets));
            updateResidentialSummaryTable();
            updateResidentialPresetOptions();
            updateResidentialBarChart();
        });

        row.innerHTML = `<td></td><td>${preset.data.predictedEnergy} kWh</td><td></td>`;
        row.querySelector('td').appendChild(presetNameText);
        row.querySelector('td').appendChild(presetNameInput);
        row.querySelector('td:nth-child(3)').appendChild(editButton);
        row.querySelector('td:nth-child(3)').appendChild(saveButton);
        row.querySelector('td:nth-child(3)').appendChild(deleteButton);
        presetTableBody.appendChild(row);
    });
}

// Function to update commercial preset summary table and allow editing of preset names
function updateCommercialSummaryTable() {
    const presetTableBody = document.getElementById('presetSummaryTableCommercial').querySelector('tbody');
    presetTableBody.innerHTML = ''; // Clear previous entries

    if (commercialPresets.length === 0) {
        presetTableBody.innerHTML = '<tr><td colspan="3">No presets available</td></tr>';
        return;
    }

    commercialPresets.forEach((preset, index) => {
        const row = document.createElement('tr');
        const presetNameText = document.createElement('span');
        presetNameText.className = "preset-name-text";
        presetNameText.textContent = preset.presetName;

        const presetNameInput = document.createElement('input');
        presetNameInput.type = "text";
        presetNameInput.className = "form-control form-control-sm preset-name-input";
        presetNameInput.style.display = "none";
        presetNameInput.value = preset.presetName;

        const editButton = document.createElement('button');
        editButton.className = 'btn btn-sm btn-primary';
        editButton.textContent = 'Edit';

        const saveButton = document.createElement('button');
        saveButton.className = 'btn btn-sm btn-success';
        saveButton.textContent = 'Save';
        saveButton.style.display = 'none';

        editButton.addEventListener('click', () => {
            presetNameText.style.display = 'none';
            presetNameInput.style.display = 'inline-block';
            editButton.style.display = 'none';
            saveButton.style.display = 'inline-block';
        });

        saveButton.addEventListener('click', () => {
            const newPresetName = presetNameInput.value.trim();
            if (newPresetName && newPresetName !== preset.presetName) {
                commercialPresets[index].presetName = newPresetName;
                localStorage.setItem('commercialPresets', JSON.stringify(commercialPresets));
                updateCommercialSummaryTable(); // Refresh the table
                updateCommercialPresetOptions();
                updateCommercialBarChart();
            }
        });

        const deleteButton = document.createElement('button');
        deleteButton.className = 'btn btn-sm btn-danger';
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', () => {
            commercialPresets.splice(index, 1);
            localStorage.setItem('commercialPresets', JSON.stringify(commercialPresets));
            updateCommercialSummaryTable();
            updateCommercialPresetOptions();
            updateCommercialBarChart();
        });

        row.innerHTML = `<td></td><td>${preset.data.predictedEnergy} kWh</td><td></td>`;
        row.querySelector('td').appendChild(presetNameText);
        row.querySelector('td').appendChild(presetNameInput);
        row.querySelector('td:nth-child(3)').appendChild(editButton);
        row.querySelector('td:nth-child(3)').appendChild(saveButton);
        row.querySelector('td:nth-child(3)').appendChild(deleteButton);
        presetTableBody.appendChild(row);
    });
}

// Update residential bar chart
function updateResidentialBarChart() {
    const ctx = document.getElementById('energyBarChartResidential').getContext('2d');
    const labels = residentialPresets.map(p => p.presetName);
    const data = residentialPresets.map(p => p.data.predictedEnergy);

    if (residentialBarChart) residentialBarChart.destroy(); // Destroy previous chart

    residentialBarChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Predicted Energy Consumption (kWh)',
                data: data,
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

// Update commercial bar chart
function updateCommercialBarChart() {
    const ctx = document.getElementById('energyBarChartCommercial').getContext('2d');
    const labels = commercialPresets.map(p => p.presetName);
    const data = commercialPresets.map(p => p.data.predictedEnergy);

    if (commercialBarChart) commercialBarChart.destroy(); // Destroy previous chart

    commercialBarChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Predicted Energy Consumption (kWh)',
                data: data,
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderColor: 'rgba(255, 99, 132, 1)',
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

// Delete all residential presets
function deleteAllResidentialPresets() {
    const confirmation = confirm("Are you sure you want to delete all residential presets? This action cannot be undone.");
    if (confirmation) {
        residentialPresets = [];
        localStorage.removeItem('residentialPresets');
        updateResidentialPresetOptions();
        updateResidentialSummaryTable();
        updateResidentialBarChart();
        alert("All residential presets have been deleted.");
    }
}

// Delete all commercial presets
function deleteAllCommercialPresets() {
    const confirmation = confirm("Are you sure you want to delete all commercial presets? This action cannot be undone.");
    if (confirmation) {
        commercialPresets = [];
        localStorage.removeItem('commercialPresets');
        updateCommercialPresetOptions();
        updateCommercialSummaryTable();
        updateCommercialBarChart();
        alert("All commercial presets have been deleted.");
    }
}

// Attach event listeners for the clear all buttons
document.getElementById('deleteAllPresetsResidentialButton').addEventListener('click', deleteAllResidentialPresets);
document.getElementById('deleteAllPresetsCommercialButton').addEventListener('click', deleteAllCommercialPresets);

// Initialize preset options, summary tables, and bar charts when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    updateResidentialPresetOptions();
    updateCommercialPresetOptions();
    updateResidentialSummaryTable();
    updateCommercialSummaryTable();
    updateResidentialBarChart();
    updateCommercialBarChart();
});

