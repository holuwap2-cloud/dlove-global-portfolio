const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '✕' : '☰';
  });

  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    });
  });
}

const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();


// D.LOVE project enquiry form
const enquiryForm = document.querySelector('#project-enquiry');

if (enquiryForm) {
  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!enquiryForm.reportValidity()) return;

    const data = new FormData(enquiryForm);
    const message = [
      'NEW PROJECT ENQUIRY - D.LOVE',
      '',
      'Name: ' + data.get('name'),
      'Email: ' + data.get('email'),
      'Country: ' + data.get('country'),
      'Service: ' + data.get('service'),
      'Estimated Budget: ' + data.get('budget'),
      '',
      'Project Details:',
      data.get('details')
    ].join('\n');

    const whatsappUrl = 'https://wa.me/2347042095015?text=' + encodeURIComponent(message);
    const opened = window.open(whatsappUrl, '_blank');

    if (!opened) {
      window.location.href = whatsappUrl;
    }

    const notice = document.querySelector('#form-notice');
    if (notice) {
      notice.textContent = 'Your enquiry is ready in WhatsApp. Please press Send there to deliver it.';
    }
  });
}
