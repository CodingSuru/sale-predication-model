// scripts.js
let currentSessionId = null;

function openTab(evt, tabName) {
    var i, tabcontent, tablinks;
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].classList.remove("active");
    }
    tablinks = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }
    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// Drag and Drop functionality
const dragDropArea = document.getElementById('dragDropArea');

dragDropArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    dragDropArea.classList.add('drag-over');
});

dragDropArea.addEventListener('dragleave', () => {
    dragDropArea.classList.remove('drag-over');
});

dragDropArea.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDropArea.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        handleFile(file);
    }
}

function handleFile(file) {
    const uploadStatus = document.getElementById('uploadStatus');
    const uploadedFileName = document.getElementById('uploadedFileName');
    
    uploadStatus.classList.remove('hidden');
    uploadStatus.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading...';
    uploadStatus.className = 'upload-status';
    
    const formData = new FormData();
    formData.append('file', file);
    
    fetch('/upload_dotnet_data', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.error || data.warning) {
            uploadStatus.innerHTML = '<i class="fas fa-exclamation-circle"></i> Error: ' + (data.error || data.warning);
            uploadStatus.className = 'upload-status error';
            currentSessionId = null;
        } else {
            currentSessionId = data.session_id;
            uploadStatus.innerHTML = '<i class="fas fa-check-circle"></i> Success! ' + data.message + ' (' + data.row_count + ' rows)';
            uploadStatus.className = 'upload-status success';
            
            uploadedFileName.classList.remove('hidden');
            uploadedFileName.innerHTML = '<i class="fas fa-file"></i> ' + file.name;
            
            // Refresh company dropdowns
            refreshCompanyDropdowns();
        }
    })
    .catch(error => {
        uploadStatus.innerHTML = '<i class="fas fa-exclamation-circle"></i> Error: ' + error.message;
        uploadStatus.className = 'upload-status error';
    });
}

function refreshCompanyDropdowns() {
    if (!currentSessionId) {
        console.error('No session ID available');
        return;
    }
    
    fetch('/get_companies', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ session_id: currentSessionId })
    })
    .then(response => response.json())
    .then(data => {
        if (data.companies) {
            const fetchCompany = document.getElementById('fetchCompany');
            const foreCompany = document.getElementById('foreCompany');
            
            // Clear existing options except the first one
            fetchCompany.innerHTML = '<option value="">Select a company...</option>';
            foreCompany.innerHTML = '<option value="">Select a company...</option>';
            
            // Add new options
            data.companies.forEach(company => {
                const option1 = document.createElement('option');
                option1.value = company;
                option1.textContent = company;
                fetchCompany.appendChild(option1);
                
                const option2 = document.createElement('option');
                option2.value = company;
                option2.textContent = company;
                foreCompany.appendChild(option2);
            });
        }
    })
    .catch(error => {
        console.error('Error refreshing companies:', error);
    });
}

function fetchQuantity() {
    if (!currentSessionId) {
        alert('Please upload data first.');
        return;
    }
    
    var company = document.getElementById('fetchCompany').value;
    var fromDate = document.getElementById('fetchFromDate').value;
    var toDate = document.getElementById('fetchToDate').value;

    if (!company || !fromDate || !toDate) {
        alert('Please fill in all fields.');
        return;
    }

    document.getElementById('quantityResults').style.display = 'block';
    document.getElementById('quantityTable').classList.add('hidden');

    fetch('/get_quantity', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            company: company,
            from_date: fromDate,
            to_date: toDate,
            session_id: currentSessionId
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log('Response data:', data);
        if (data.error) {
            alert('Error: ' + data.error);
            return;
        }
        
        if (data.total_quantity !== undefined) {
            document.getElementById('quantityTable').classList.remove('hidden');
            document.getElementById('resultCompany').innerText = company;
            document.getElementById('resultFromDate').innerText = fromDate;
            document.getElementById('resultToDate').innerText = toDate;
            document.getElementById('resultQuantity').innerText = data.total_quantity;
        } else {
            alert('No quantity data received');
        }
    })
    .catch(error => {
        console.error('Fetch error:', error);
        alert('An error occurred: ' + error.message);
    });
}

function forecast() {
    if (!currentSessionId) {
        alert('Please upload data first.');
        return;
    }
    
    var company = document.getElementById('foreCompany').value;
    var fromDate = document.getElementById('foreFromDate').value;
    var toDate = document.getElementById('foreToDate').value;
    var frequency = document.getElementById('frequency').value;

    if (!company || !fromDate || !toDate || !frequency) {
        alert('Please fill in all fields.');
        return;
    }

    document.getElementById('loadingIndicator').classList.remove('hidden');
    document.getElementById('forecastTable').classList.add('hidden');

    fetch('/forecast', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            company: company,
            from_date: fromDate,
            to_date: toDate,
            frequency: frequency,
            session_id: currentSessionId
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        document.getElementById('loadingIndicator').classList.add('hidden');
        console.log('Forecast response data:', data);
        
        if (data.error) {
            alert('Error: ' + data.error);
            return;
        }
        
        if (data.predictions && data.predictions.length > 0) {
            document.getElementById('forecastTable').classList.remove('hidden');
            var tbody = document.getElementById('forecastResultsBody');
            tbody.innerHTML = '';
            
            data.predictions.forEach(prediction => {
                var row = document.createElement('tr');
                row.innerHTML = `
                    <td>${prediction.Item}</td>
                    <td>${prediction['Company Name']}</td>
                    <td>${prediction['Forecasted Quantity']}</td>
                    <td>${prediction.Date}</td>
                `;
                tbody.appendChild(row);
            });
        } else {
            alert('No forecast data received');
        }
    })
    .catch(error => {
        document.getElementById('loadingIndicator').classList.add('hidden');
        console.error('Forecast error:', error);
        alert('An error occurred: ' + error.message);
    });
}

function refreshFileList() {
    fetch('/list_outputs')
    .then(response => response.json())
    .then(data => {
        const fileList = document.getElementById('fileList');
        fileList.innerHTML = '';
        
        if (data.files && data.files.length > 0) {
            data.files.forEach(file => {
                const fileItem = document.createElement('div');
                fileItem.className = 'file-item';
                fileItem.innerHTML = `
                    <span><i class="fas fa-file-excel"></i> ${file}</span>
                    <button class="btn small" onclick="downloadFile('${file}')">
                        <i class="fas fa-download"></i> Download
                    </button>
                `;
                fileList.appendChild(fileItem);
            });
        } else {
            fileList.innerHTML = '<p class="no-files">No output files available yet.</p>';
        }
    })
    .catch(error => {
        console.error('Error fetching file list:', error);
        alert('Error loading file list: ' + error.message);
    });
}

function downloadFile(filename) {
    window.location.href = '/download/' + filename;
}

// Load file list on page load
document.addEventListener('DOMContentLoaded', () => {
    refreshFileList();
});