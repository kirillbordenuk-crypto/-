const page = document.body.dataset.page;
const cursorLight = document.getElementById('cursorLight');
const stars = document.getElementById('stars');
const pages = ['index.html', 'tours.html', 'contacts.html'];

function moveLight(event) {
    if (!cursorLight) return;
    cursorLight.style.left = event.clientX + 'px';
    cursorLight.style.top = event.clientY + 'px';
}

document.addEventListener('mousemove', moveLight);

function toggleStars() {
    document.body.classList.toggle('stars-hidden');
}

function setupTiltCards() {
    const cards = document.querySelectorAll('.tilt-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', event => {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const rotateX = ((y / rect.height) - 0.5) * -10;
            const rotateY = ((x / rect.width) - 0.5) * 10;
            card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

function setupKeyboardNavigation(event) {
    const tag = document.activeElement.tagName.toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

    if (!isTyping && event.key === '1') location.href = pages[0];
    if (!isTyping && event.key === '2') location.href = pages[1];
    if (!isTyping && event.key === '3') location.href = pages[2];
    if (!isTyping && event.key.toLowerCase() === 's') toggleStars();
}

document.addEventListener('keydown', setupKeyboardNavigation);
setupTiltCards();

function setupHomePage() {
    const launchBtn = document.getElementById('launchBtn');
    const rocket = document.getElementById('rocket');
    const rocketZone = document.getElementById('rocketZone');

    function launchRocket() {
        if (!rocket) return;
        rocket.classList.remove('launch');
        void rocket.offsetWidth;
        rocket.classList.add('launch');
    }

    if (launchBtn) launchBtn.addEventListener('click', launchRocket);

    document.addEventListener('keydown', event => {
        const tag = document.activeElement.tagName.toLowerCase();
        const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';
        if (!isTyping && event.code === 'Space') {
            event.preventDefault();
            launchRocket();
        }
    });

    if (rocketZone) {
        rocketZone.addEventListener('mouseenter', () => {
            rocket.style.transform = 'rotate(-8deg) scale(1.12)';
        });
        rocketZone.addEventListener('mouseleave', () => {
            rocket.style.transform = 'rotate(-18deg) scale(1)';
        });
    }
}

function setupToursPage() {
    const cards = Array.from(document.querySelectorAll('.tour-card'));
    const selectedInfo = document.getElementById('selectedInfo');
    const prevBtn = document.getElementById('prevTour');
    const nextBtn = document.getElementById('nextTour');
    let selectedIndex = 0;

    function selectTour(index) {
        if (!cards.length) return;
        selectedIndex = (index + cards.length) % cards.length;

        cards.forEach(card => card.classList.remove('selected'));
        const selected = cards[selectedIndex];
        selected.classList.add('selected');
        selected.focus();

        if (selectedInfo) {
            selectedInfo.textContent = `Выбран тур: ${selected.dataset.name} — ${selected.dataset.price}`;
        }
    }

    cards.forEach((card, index) => {
        card.addEventListener('click', () => selectTour(index));
        card.addEventListener('mouseenter', () => selectTour(index));
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter') selectTour(index);
        });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => selectTour(selectedIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => selectTour(selectedIndex + 1));

    document.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') selectTour(selectedIndex - 1);
        if (event.key === 'ArrowRight') selectTour(selectedIndex + 1);
    });
}

function setupContactsPage() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('nameInput');
    const tourSelect = document.getElementById('tourSelect');
    const messageInput = document.getElementById('messageInput');
    const messageBox = document.getElementById('messageBox');
    const messageIcon = document.getElementById('messageIcon');

    function showSuccess(name, tour) {
        messageIcon.textContent = '✅';
        messageIcon.classList.remove('success');
        void messageIcon.offsetWidth;
        messageIcon.classList.add('success');
        messageBox.innerHTML = `
            <div class="big-icon success">✅</div>
            <h2>Заявка отправлена!</h2>
            <p>${name}, мы получили вашу заявку на тур «${tour}».</p>
        `;
    }

    function clearForm() {
        form.reset();
        messageBox.innerHTML = `
            <div class="big-icon">📡</div>
            <h2>Форма очищена</h2>
            <p>Можно заполнить заявку заново.</p>
        `;
    }

    if (form) {
        form.addEventListener('submit', event => {
            event.preventDefault();
            const name = nameInput.value.trim();

            if (!name) {
                form.classList.remove('shake');
                void form.offsetWidth;
                form.classList.add('shake');
                nameInput.focus();
                return;
            }

            showSuccess(name, tourSelect.value);
        });
    }

    [nameInput, tourSelect, messageInput].forEach(field => {
        if (!field) return;
        field.addEventListener('input', () => {
            field.style.borderColor = '#00d9ff';
        });
        field.addEventListener('blur', () => {
            field.style.borderColor = '';
        });
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') clearForm();
    });
}

if (page === 'home') setupHomePage();
if (page === 'tours') setupToursPage();
if (page === 'contacts') setupContactsPage();
