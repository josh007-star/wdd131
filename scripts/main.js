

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

        menuButton.setAttribute('aria-expanded', isOpen);
        menuButton.textContent = isOpen ? '✕' : '☰';
    });
}

// FOOTER DATE INFORMATION
const currentYear = document.querySelector('#currentyear');
const lastModified = document.querySelector('#lastModified');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent = document.lastModified;
}

// FAN SUBMISSIONS
const fanForm = document.querySelector('#fan-form');
const formMessage = document.querySelector('#form-message');
const fanCount = document.querySelector('#fan-count');

const storageKey = 'nigerianFootballFans';

// GET SAVED SUBMISSIONS
function getFanSubmissions() {
    const savedFans = localStorage.getItem(storageKey);

    return savedFans ? JSON.parse(savedFans) : [];
}

// DISPLAY SUBMISSIONS
function displayFanSubmissions() {
    const submissions = getFanSubmissions();

    if (fanCount) {
        if (submissions.length === 0) {
            fanCount.textContent = 'No fan submissions yet.';
        } else {
            const latestFan = submissions[submissions.length - 1];

            fanCount.textContent =
                `${submissions.length} fan submission(s) received. ` +
                `The latest favourite player is ${latestFan.player}.`;
        }
    }
}

// HANDLE FORM SUBMISSION
if (fanForm) {
    fanForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const fanName = document.querySelector('#fan-name').value.trim();
        const favouritePlayer =
            document.querySelector('#favourite-player').value;
        const fanReason = document.querySelector('#fan-reason').value.trim();

        if (!fanName || !favouritePlayer || !fanReason) {
            formMessage.textContent = 'Please complete all fields.';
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

        localStorage.setItem(storageKey, JSON.stringify(submissions));

        formMessage.textContent =
            `Thank you, ${fanName}! Your favourite player has been saved.`;

        fanForm.reset();

        displayFanSubmissions();
    });
}

// PLAYER FILTER FUNCTION
function filterPlayers(players, category) {
    if (category === 'all') {
        return players;
    }

    return players.filter((player) =>
        player.position.toLowerCase() === category.toLowerCase()
    );
}

// FOOTBALL PLAYER DATA
const featuredPlayers = [
    {
        name: 'Victor Osimhen',
        position: 'Forward',
        country: 'Nigeria'
    },
    {
        name: 'Jay-Jay Okocha',
        position: 'Midfielder',
        country: 'Nigeria'
    },
    {
        name: 'Asisat Oshoala',
        position: 'Forward',
        country: 'Nigeria'
    },
    {
        name: 'Nwankwo Kanu',
        position: 'Forward',
        country: 'Nigeria'
    },
    {
        name: 'Wilfred Ndidi',
        position: 'Midfielder',
        country: 'Nigeria'
    },
    {
        name: 'Alex Iwobi',
        position: 'Midfielder',
        country: 'Nigeria'
    },
    {
        name: 'Ademola Lookman',
        position: 'Forward',
        country: 'Nigeria'
    },
    {
        name: 'Rashidi Yekini',
        position: 'Forward',
        country: 'Nigeria'
    }
];

// DISPLAY SAVED FAN SUBMISSIONS WHEN PAGE LOADS
displayFanSubmissions();
