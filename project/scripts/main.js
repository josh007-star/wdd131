


/* =========================================
   NIGERIAN FOOTBALL HUB
   Main JavaScript
========================================= */

// MOBILE NAVIGATION
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('open');

        menuButton.setAttribute('aria-expanded', String(isOpen));
        menuButton.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation' : 'Open navigation'
        );
        menuButton.textContent = isOpen ? '✕' : '☰';
    });
}

// FOOTER DATE INFORMATION
const currentYear =
    document.querySelector('#current-year') ||
    document.querySelector('#currentyear');

const lastModified = document.querySelector('#lastModified');

if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}

if (lastModified) {
    lastModified.textContent = document.lastModified;
}

// FOOTBALL PLAYER DATA
const featuredPlayers = [
    { name: 'Victor Osimhen', position: 'Forward' },
    { name: 'Jay-Jay Okocha', position: 'Midfielder' },
    { name: 'Nwankwo Kanu', position: 'Forward' },
    { name: 'Wilfred Ndidi', position: 'Midfielder' },
    { name: 'William Troost-Ekong', position: 'Defender' },
    { name: 'Asisat Oshoala', position: 'Forward' },
    { name: 'Alex Iwobi', position: 'Midfielder' },
    { name: 'Ademola Lookman', position: 'Forward' }
];

// FILTER PLAYERS
function filterPlayers(players, category) {
    const selectedCategory = category.toLowerCase();

    if (selectedCategory === 'all') {
        return players;
    }

    return players.filter(
        (player) => player.position.toLowerCase() === selectedCategory
    );
}

// PLAYER FILTER SELECT
const positionFilter = document.querySelector('#position-filter');
const playerCards = document.querySelectorAll('.player-card');
const playerCount = document.querySelector('#player-count');
const emptyState = document.querySelector('#empty-state');

// UPDATE PLAYER DISPLAY
function updatePlayerDisplay(category) {
    const filteredPlayers = filterPlayers(featuredPlayers, category);
    let visibleCount = 0;

    playerCards.forEach((card) => {
        const playerName = card.querySelector('h3')?.textContent.trim();

        const shouldShow = filteredPlayers.some(
            (player) => player.name === playerName
        );

        card.hidden = !shouldShow;

        if (shouldShow) {
            visibleCount++;
        }
    });

    if (playerCount) {
        playerCount.textContent =
            `${visibleCount} player${visibleCount === 1 ? '' : 's'} displayed`;
    }

    if (emptyState) {
        emptyState.hidden = visibleCount !== 0;
    }
}

// LISTEN FOR FILTER CHANGES
if (positionFilter) {
    positionFilter.addEventListener('change', () => {
        updatePlayerDisplay(positionFilter.value);
    });

    updatePlayerDisplay(positionFilter.value);
}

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
            fanCount.textContent = 'No fan submissions yet.';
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

        const fanName =
            document.querySelector('#fan-name')?.value.trim() || '';

        const favouritePlayer =
            document.querySelector('#favourite-player')?.value || '';

        const fanReason =
            document.querySelector('#fan-reason')?.value.trim() || '';

        if (!fanName || !favouritePlayer || !fanReason) {
            if (formMessage) {
                formMessage.textContent = 'Please complete all fields.';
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
            localStorage.setItem(
                storageKey,
                JSON.stringify(submissions)
            );

            if (formMessage) {
                formMessage.textContent =
                    `Thank you, ${fanName}! Your favourite player has been saved.`;
            }

            fanForm.reset();
            displayFanSubmissions();

        } catch (error) {
            if (formMessage) {
                formMessage.textContent =
                    'Your submission could not be saved. Please try again.';
            }
        }
    });
}

// DISPLAY SAVED SUBMISSIONS WHEN THE PAGE LOADS
displayFanSubmissions();

