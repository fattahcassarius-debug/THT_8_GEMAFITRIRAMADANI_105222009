// script.js
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  const successMessage = document.getElementById('successMessage');

  // Elemen input dan error message
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  // Fungsi untuk menampilkan error
  function showError(input, errorElement, message) {
    input.classList.add('border-red-500');
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
  }

  // Fungsi untuk menghilangkan error
  function clearError(input, errorElement) {
    input.classList.remove('border-red-500');
    errorElement.classList.add('hidden');
  }

  // Fungsi reset semua error
  function clearAllErrors() {
    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(messageInput, messageError);
    successMessage.classList.add('hidden');
  }

  // Validasi email sederhana
  function isValidEmail(email) {
    const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return re.test(String(email).toLowerCase());
  }

  // Event submit form
  form.addEventListener('submit', function (e) {
    e.preventDefault(); // Mencegah reload halaman
    clearAllErrors();

    let hasError = false;

    // Validasi Nama
    if (nameInput.value.trim() === '') {
      showError(nameInput, nameError, 'Nama wajib diisi ya!');
      hasError = true;
    }

    // Validasi Email
    if (emailInput.value.trim() === '') {
      showError(emailInput, emailError, 'Email wajib diisi!');
      hasError = true;
    } else if (!isValidEmail(emailInput.value.trim())) {
      showError(emailInput, emailError, 'Email tidak valid, coba lagi dong!');
      hasError = true;
    }

    // Validasi Pesan
    if (messageInput.value.trim() === '') {
      showError(messageInput, messageError, 'Pesan jangan sampai kosong ya!');
      hasError = true;
    }

    // Jika tidak ada error → sukses
    if (!hasError) {
      successMessage.textContent = 'Yeay! Pesan berhasil dikirim! 🎉 Saya akan balas secepatnya.';
      successMessage.classList.remove('hidden');
      
      // Reset form
      form.reset();

      // Optional: scroll ke pesan sukses
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // hapus error saat user mulai mengetik lagi
  [nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener('input', function () {
      if (input === nameInput) clearError(nameInput, nameError);
      if (input === emailInput) clearError(emailInput, emailError);
      if (input === messageInput) clearError(messageInput, messageError);
    });
  });
});