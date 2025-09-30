// main.js - Archivo principal de JavaScript para la aplicación de agendamiento de citas

document.addEventListener('DOMContentLoaded', function() {
    const appointmentForm = document.getElementById('appointment-form');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const formData = new FormData(appointmentForm);
            const data = Object.fromEntries(formData.entries());

            fetch('/api/appointments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            })
            .then(response => response.json())
            .then(data => {
                alert('Cita agendada con éxito: ' + data.id);
                appointmentForm.reset();
            })
            .catch((error) => {
                console.error('Error:', error);
                alert('Error al agendar la cita. Inténtalo de nuevo.');
            });
        });
    }

    const locationInput = document.getElementById('location-input');
    const recommendButton = document.getElementById('recommend-button');
    const recommendationsList = document.getElementById('recommendations-list');

    if (recommendButton) {
        recommendButton.addEventListener('click', function() {
            const location = locationInput.value;

            fetch(`/api/recommendations?location=${encodeURIComponent(location)}`)
            .then(response => response.json())
            .then(data => {
                recommendationsList.innerHTML = '';
                data.forEach(barbershop => {
                    const listItem = document.createElement('li');
                    listItem.textContent = barbershop.name;
                    recommendationsList.appendChild(listItem);
                });
            })
            .catch((error) => {
                console.error('Error:', error);
                alert('Error al obtener recomendaciones. Inténtalo de nuevo.');
            });
        });
    }
});