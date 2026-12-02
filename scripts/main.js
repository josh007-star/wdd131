

/* =========================================
   NIGERIAN FOOTBALL HUB
   Main JavaScript
========================================= */

// MOBILE NAVIGATION
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('open');

        menuButton.setAttribute('aria-expanded', `${isOpen}`);
        menuButton.textContent = isOpen ? '✕' : '☰';
    });
}

// FOOTER DATE INFORMATION
const currentYear = document.querySelector('#currentyear');
const lastModified = document.querySelector('#lastModified');

if (currentYear) {
    currentYear.textContent = `${new Date().getFullYear()}`;
}

if (lastModified) {
    lastModified.textContent = `${document.lastModified}`;
}

// FOOTBALL PLAYER DATA
const featuredPlayers = [
    { name: 'Victor Osimhen', position: 'forward', country: 'Nigeria' },
    { name: 'Jay-Jay Okocha', position: 'midfielder', country: 'Nigeria' },
    { name: 'Asisat Oshoala', position: 'forward', country: 'Nigeria' },
    { name: 'Nwankwo Kanu', position: 'forward', country: 'Nigeria' },
    { name: 'Wilfred Ndidi', position: 'midfielder', country: 'Nigeria' },
    { name: 'Alex Iwobi', position: 'midfielder', country: 'Nigeria' },
    { name: 'Ademola Lookman', position: 'forward', country: 'Nigeria' },
    { name: 'Rashidi Yekini', position: 'forward', country: 'Nigeria' }
];

// FILTER PLAYERS USING ARRAY FILTER METHOD
function filterPlayers(players, category) {
    if (category === 'all') {
        return players;
    }

    return players.filter((player) => player.position === category);
}

// PLAYER FILTER BUTTONS
const filterButtons = document.querySelectorAll('.filter-button');
const playerCards = document.querySelectorAll('.profile-card');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selectedCategory = button.dataset.filter;

        filterButtons.forEach((filterButton) => {
            filterButton.classList.remove('active');
        });

        button.classList.add('active');

        const filteredPlayers = filterPlayers(
            featuredPlayers,
            selectedCategory
        );

        playerCards.forEach((card) => {
            const playerName = card.querySelector('h2')?.textContent.trim();

            const shouldShow = filteredPlayers.some(
                (player) => player.name === playerName
            );

            card.classList.toggle('hidden', !shouldShow);
        });
    });
});

// FAN SUBMISSIONS
const fanForm = document.querySelector('#fan-form');
const formMessage = document.querySelector('#form-message');
const fanCount = document.querySelector('#fan-count');

const storageKey = 'nigerianFootballFans';

// GET SAVED SUBMISSIONS
function getFanSubmissions() {
    try {
        const savedFans = localStorage.getItem(storageKey);
        return savedFans ? JSON.parse(savedFans) : [];
    } catch (error) {
        return [];
    }
}

// DISPLAY SAVED SUBMISSIONS
function displayFanSubmissions() {
    const submissions = getFanSubmissions();

    if (fanCount) {
        if (submissions.length === 0) {
            fanCount.textContent = `No fan submissions yet.`;
        } else {
            const latestFan = submissions[submissions.length - 1];

            fanCount.textContent =
                `${submissions.length} fan submission(s) received. ` +
                `The latest favourite player is ${latestFan.player}.`;
        }
    }
}

// HANDLE FAN FORM SUBMISSION
if (fanForm) {
    fanForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const fanName = document.querySelector('#fan-name').value.trim();
        const favouritePlayer =
            document.querySelector('#favourite-player').value;
        const fanReason = document.querySelector('#fan-reason').value.trim();

        if (!fanName || !favouritePlayer || !fanReason) {
            if (formMessage) {
                formMessage.textContent = `Please complete all fields.`;
            }
            return;
        }

        const newSubmission = {
            name: fanName,
            player: favouritePlayer,
            reason: fanReason,
            date: new Date().toLocaleDateString()
        };

        const submissions = getFanSubmissions();

        submissions.push(newSubmission);

        try {
            localStorage.setItem(storageKey, JSON.stringify(submissions));

            if (formMessage) {
                formMessage.textContent =
                    `Thank you, ${fanName}! Your favourite player has been saved.`;
            }

            fanForm.reset();
            displayFanSubmissions();
        } catch (error) {
            if (formMessage) {
                formMessage.textContent =
                    `Your submission could not be saved. Please try again.`;
            }
        }
    });
}

// SHOW SAVED SUBMISSIONS WHEN THE PAGE LOADS
displayFanSubmissions();

