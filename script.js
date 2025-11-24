document.getElementById('criteria-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop the form from submitting normally

    const form = e.target;
    const criteria = [
        { id: 'downtime', name: 'Downtime Required' },
        { id: 'impact-user', name: 'Business Impact (End user)' },
        { id: 'test-env', name: 'Test Environment' },
        { id: 'scope', name: 'Scope of Change' },
        { id: 'backout', name: 'Back-out Plan' },
        { id: 'impact-level', name: 'Impact Level (Other Systems)' },
        { id: 'security', name: 'System/Data Impacted (Security)' },
        { id: 'rehearsal', name: 'Deployment Rehearsal' }
    ];

    let totalScore = 0;
    const summaryDetails = document.getElementById('summary-details');
    summaryDetails.innerHTML = ''; // Clear previous results

    let allSelected = true;

    criteria.forEach(criterion => {
        const selectElement = form.elements[criterion.id];
        const score = parseInt(selectElement.value, 10);
        const selectedText = selectElement.options[selectElement.selectedIndex].text.replace(/\s*\(Score: \d+\)\s*/, ''); // Get text, remove score part

        if (isNaN(score)) {
            allSelected = false;
            // Optionally highlight the missing selection
            // selectElement.style.borderColor = 'red'; 
            return;
        }

        // selectElement.style.borderColor = '#ddd'; // Reset border color

        totalScore += score;

        // Add to summary
        const detailItem = document.createElement('div');
        detailItem.classList.add('summary-item');
        detailItem.innerHTML = `
            <strong>${criterion.name}:</strong> 
            ${selectedText} 
            (Score: ${score})
        `;
        summaryDetails.appendChild(detailItem);
    });

    const summaryDiv = document.getElementById('summary');
    const totalScoreDiv = document.getElementById('total-score');

    if (allSelected) {
        // Display the results
        totalScoreDiv.textContent = `TOTAL CHANGE CATEGORY SCORE: ${totalScore}`;
        summaryDiv.style.display = 'block';
    } else {
        // Handle case where not all criteria were selected
        alert('Please select an option for ALL criteria before submitting.');
        summaryDiv.style.display = 'none';
    }
});