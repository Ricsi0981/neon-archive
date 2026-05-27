async function initFeedbackDemo() {
  const sendButton = document.getElementById('send-code');
  const verifyButton = document.getElementById('verify-code');
  const nameInput = document.getElementById('feedback-name');
  const emailInput = document.getElementById('feedback-email');
  const messageInput = document.getElementById('feedback-message');
  const statusBox = document.getElementById('verification-status');
  const debugBox = document.getElementById('debug-code');

  if (!sendButton || !verifyButton || !emailInput || !nameInput || !messageInput) {
    return;
  }

  sendButton.addEventListener('click', async () => {
    const email = emailInput.value.trim();
    if (!email) {
      statusBox.textContent = 'Enter a valid email before requesting the code.';
      return;
    }

    try {
      const response = await fetch('/api/feedback/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (response.ok) {
        statusBox.textContent = 'Verification code simulated. Enter the code and submit.';
        debugBox.textContent = `DEBUG CODE: ${data.code}`;
      } else {
        statusBox.textContent = data.error || 'Failed to send code.';
      }
    } catch (error) {
      statusBox.textContent = 'Unable to contact the verification service.';
    }
  });

  verifyButton.addEventListener('click', async () => {
    const email = emailInput.value.trim();
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    const code = prompt('Enter the 6-digit verification code:');

    if (!email || !name || !message || !code) {
      statusBox.textContent = 'Please provide all feedback fields and the verification code.';
      return;
    }

    try {
      const response = await fetch('/api/feedback/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, message, code })
      });
      const data = await response.json();
      if (response.ok) {
        statusBox.textContent = 'Feedback submitted to the archive. Thank you.';
        debugBox.textContent = '';
        nameInput.value = '';
        messageInput.value = '';
      } else {
        statusBox.textContent = data.error || 'Verification failed.';
      }
    } catch (error) {
      statusBox.textContent = 'Unable to contact the verification service.';
    }
  });
}

document.addEventListener('DOMContentLoaded', initFeedbackDemo);
