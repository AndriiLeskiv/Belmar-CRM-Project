const form = document.getElementById('leadForm');
const message = document.getElementById('message');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        message.textContent = 'Sending...';
        message.className = '';

        const formData = new FormData(form);
        const ip = await getUserIP();

        const payload = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            countryCode: 'GB',
            box_id: 28,
            offer_id: 5,
            landingUrl: window.location.href,
            ip: ip,
            password: 'qwerty12',
            language: 'en'
        };

        try {
            const result = await apiRequest('addlead', payload);

            if (result.status === true || result.status === 'true') {
                message.className = 'success';
                message.innerHTML = `Lead created successfully! ID: ${result.id}`;
                form.reset();
            } else {
                message.className = 'error';
                message.textContent = result.error || 'Unknown error';
            }
        } catch (error) {
            message.className = 'error';
            message.textContent = 'Request failed';
            console.error(error);
        }
    });
}