document.getElementById('ticketForm').addEventListener('submit', async function(e) {
    e.preventDefault(); 

    const REDMINE_API_KEY = 'e7a11d669cac0296017269f8ce4687283004a2e4'; 
    const PROJECT_IDENTIFIER = 'gestion-de-sistema-de-tickets';
    const PROJECT_NUMERIC_ID = 1;
    const BASE_URL = 'http://localhost:3000'; // para prueba local
    const REDMINE_URL = `${BASE_URL}/projects/${PROJECT_IDENTIFIER}/issues.json`;


    const subject = document.getElementById('subject').value;
    const description = document.getElementById('description').value;
    const messageElement = document.getElementById('message');
    const payload = {
        issue: {
            subject: subject,
            description: description,
        }
    };
    
    messageElement.textContent = 'Enviando ticket...';
    messageElement.style.color = '#333';

    try {
        const response = await fetch(REDMINE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Redmine-API-Key': REDMINE_API_KEY
            },
            body: JSON.stringify(payload)
        });


        if (response.ok) {
            const result = await response.json();
            const newIssueId = result.issue.id;
            
            messageElement.textContent = `✅ Ticket creado exitosamente. ID: ${newIssueId}`;
            messageElement.style.color = 'green';
            document.getElementById('ticketForm').reset();
            
        } else {
            const errorText = await response.text();
            messageElement.textContent = `Error al crear ticket: ${response.status} - ${errorText.substring(0, 100)}...`;
            messageElement.style.color = 'red';
        }

    } catch (error) {
        console.error('Error de red/conexión:', error);
        messageElement.textContent = 'Error de conexión. Verifica la consola.';
        messageElement.style.color = 'red';
    }
});