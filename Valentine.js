const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.textContent = '✅ Cảm ơn bạn! Lumi sẽ liên hệ trong ít phút.';
});

// Gợi ý giúp chỉnh sửa và đưa lên WordPress nhanh
console.info(
  'Lumi Landing Page: Bạn có thể sửa trực tiếp các phần có viền focus (contenteditable). ' +
  'Khi đưa lên WordPress, dùng block "Custom HTML" hoặc chuyển thành template page.'
);
