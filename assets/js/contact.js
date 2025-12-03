// Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contact-form');
  const loading = document.querySelector('.loading');
  const errorMessage = document.querySelector('.error-message');
  const sentMessage = document.querySelector('.sent-message');
  const submitBtn = document.getElementById('submit-btn');

  if (form) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();

      // Show loading state
      loading.style.display = 'block';
      errorMessage.style.display = 'none';
      sentMessage.style.display = 'none';
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      // Get form data
      const formData = new FormData(form);
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
      };

      try {
        const response = await fetch('/api/send-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
          // Success
          sentMessage.style.display = 'block';
          form.reset();
        } else {
          // Error
          errorMessage.innerHTML = result.error || 'Failed to send message';
          errorMessage.style.display = 'block';
        }
      } catch (error) {
        console.error('Error:', error);
        errorMessage.innerHTML = 'Network error. Please try again.';
        errorMessage.style.display = 'block';
      } finally {
        // Reset loading state
        loading.style.display = 'none';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    });
  }
});