document.getElementById('deletionForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.innerText;

    // Disable button and show loading state
    submitBtn.innerText = 'Submitting Request...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    submitBtn.style.cursor = 'not-allowed';

    // Simulate API call
    setTimeout(() => {
        document.getElementById('deletionForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';

        // Scroll to top of card
        document.getElementById('formCard').scrollIntoView({ behavior: 'smooth' });
    }, 1500);
});
