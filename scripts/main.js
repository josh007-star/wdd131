

const menuButton = document.querySelector(".nav-toggle");
const navigation = document.querySelector("#primary-nav");

const teamFilter = document.querySelector("#team-filter");
const positionFilter = document.querySelector("#position-filter");
const playerGrid = document.querySelector("#player-grid");
const playerCount = document.querySelector("#player-count");
const noResults = document.querySelector("#no-results");

const favouriteForm = document.querySelector("#favourite-form");
const formMessage = document.querySelector("#form-message");
const fanSubmissions = document.querySelector("#fan-submissions");
const clearSubmissionsButton = document.querySelector("#clear-submissions");

const currentYear = document.querySelector("#current-year");

/* 2. UPDATE THE FOOTER YEAR */

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* 3. MOBILE NAVIGATION MENU */

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
        });
    });
}

/* 4. PLAYER FILTERING */

function normalizeText(value) {
    return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function matchesFilter(cardValue, selectedValue, cardText) {
    const selected = normalizeText(selectedValue);

    if (selected === "" || selected === "all") {
        return true;
    }

    const card = normalizeText(cardValue);
    const text = normalizeText(cardText);

    if (card === selected || card.includes(selected)) {
        return true;
    }

    return text.includes(selected);
}

function filterPlayers() {
    if (!playerGrid) {
        return;
    }

    const cards = Array.from(playerGrid.querySelectorAll(".player-card"));

    const selectedTeam = teamFilter ? teamFilter.value : "all";
    const selectedPosition = positionFilter ? positionFilter.value : "all";

    let visiblePlayers = 0;

    cards.forEach((card) => {
        const team = card.dataset.team || "";
        const position = card.dataset.position || "";
        const cardText = card.textContent;

        const teamMatches = matchesFilter(team, selectedTeam, cardText);
        const positionMatches = matchesFilter(
            position,
            selectedPosition,
            cardText
        );

        const shouldDisplay = teamMatches && positionMatches;

        card.hidden = !shouldDisplay;

        if (shouldDisplay) {
            visiblePlayers += 1;
        }
    });

    if (playerCount) {
        playerCount.textContent =
            `Showing ${visiblePlayers} of ${cards.length} players`;
    }

    if (noResults) {
        noResults.hidden = visiblePlayers !== 0;
    }
}

if (teamFilter) {
    teamFilter.addEventListener("change", filterPlayers);
}

if (positionFilter) {
    positionFilter.addEventListener("change", filterPlayers);
}

if (playerGrid) {
    filterPlayers();
}

/* 5. FAN FAVOURITE SUBMISSIONS */

const STORAGE_KEY = "nigerianFootballHubSubmissions";

function getSubmissions() {
    try {
        const savedSubmissions = localStorage.getItem(STORAGE_KEY);

        if (savedSubmissions) {
            const parsedSubmissions = JSON.parse(savedSubmissions);

            if (Array.isArray(parsedSubmissions)) {
                return parsedSubmissions;
            }
        }
    } catch (error) {
        console.error("Could not read saved submissions:", error);
    }

    return [];
}

function saveSubmissions(submissions) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
        return true;
    } catch (error) {
        console.error("Could not save submissions:", error);
        return false;
    }
}

/* Escape user-entered text before placing it in HTML. */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}

/* Display saved fan submissions on the page. */

function displaySubmissions() {
    if (!fanSubmissions) {
        return;
    }

    const submissions = getSubmissions();

    if (submissions.length === 0) {
        fanSubmissions.innerHTML = `
            <p>No fan favourites have been submitted yet.
            Be the first to share yours!</p>
        `;

        if (clearSubmissionsButton) {
            clearSubmissionsButton.hidden = true;
        }

        return;
    }

    fanSubmissions.innerHTML = submissions.map((submission) => `
        <article class="submission-card">
            <h3>${escapeHTML(submission.name)}</h3>
            <p><strong>Favourite player:</strong>
            ${escapeHTML(submission.player)}</p>
            <p><strong>Why:</strong>
            ${escapeHTML(submission.reason)}</p>
            <p><small>${escapeHTML(submission.date)}</small></p>
        </article>
    `).join("");

    if (clearSubmissionsButton) {
        clearSubmissionsButton.hidden = false;
    }
}

/* Show a message after form submission. */

function showFormMessage(message, messageType) {
    if (!formMessage) {
        return;
    }

    formMessage.textContent = message;
    formMessage.className = `form-message ${messageType}`;
}

/* Handle the favourite-player form. */

if (favouriteForm) {
    favouriteForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(favouriteForm);

        const name = String(formData.get("fanName") || "").trim();
        const player = String(formData.get("favourite") || "").trim();
        const reason = String(formData.get("reason") || "").trim();

        if (!name || !player || !reason) {
            showFormMessage(
                "Please complete all the fields before submitting.",
                "error"
            );
            return;
        }

        if (name.length > 60 || reason.length > 300) {
            showFormMessage(
                "Please keep your name under 60 characters and your reason under 300 characters.",
                "error"
            );
            return;
        }

        const newSubmission = {
            name: name,
            player: player,
            reason: reason,
            date: new Date().toLocaleDateString()
        };

        const submissions = getSubmissions();

        submissions.unshift(newSubmission);

        const saved = saveSubmissions(submissions);

        if (saved) {
            displaySubmissions();
            favouriteForm.reset();

            showFormMessage(
                "Thank you! Your favourite player has been submitted.",
                "success"
            );
        } else {
            showFormMessage(
                "Your submission could not be saved. Please try again.",
                "error"
            );
        }
    });
}

/* 6. CLEAR SAVED SUBMISSIONS */

if (clearSubmissionsButton) {
    clearSubmissionsButton.addEventListener("click", () => {
        const submissions = getSubmissions();

        if (submissions.length === 0) {
            return;
        }

        const confirmClear = window.confirm(
            "Are you sure you want to clear all saved fan submissions?"
        );

        if (confirmClear) {
            try {
                localStorage.removeItem(STORAGE_KEY);
                displaySubmissions();
                showFormMessage(
                    "All saved submissions have been cleared.",
                    "success"
                );
            } catch (error) {
                console.error("Could not clear submissions:", error);

                showFormMessage(
                    "The submissions could not be cleared.",
                    "error"
                );
            }
        }
    });
}

/* 7. LOAD SAVED SUBMISSIONS WHEN THE PAGE OPENS */

displaySubmissions();
