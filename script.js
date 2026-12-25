
/* =========================================
   CHASMA - SMART WATER MONITORING
   Professional JavaScript
   Version 4.0
========================================= */

"use strict";


/* =========================================
   1. DOM ELEMENTS
========================================= */

const elements = {

    menuToggle: document.querySelector("#menuToggle"),
    navLinks: document.querySelector("#navLinks"),

    reportButtons: [
        document.querySelector("#reportButton"),
        document.querySelector("#mobileReportButton"),
        document.querySelector("#heroReportButton"),
        document.querySelector("#ctaReportButton")
    ],

    modal: document.querySelector("#reportModal"),
    closeModal: document.querySelector("#closeModal"),
    reportForm: document.querySelector("#reportForm"),
    formMessage: document.querySelector("#formMessage"),

    waterLevel: document.querySelector("#waterLevel"),
    waterProgress: document.querySelector("#waterProgress"),
    waterStatus: document.querySelector("#waterStatus"),
    lastUpdated: document.querySelector("#lastUpdated"),

    areaList: document.querySelector("#areaList"),

    totalAreas: document.querySelector("#totalAreas"),
    availableAreas: document.querySelector("#availableAreas"),
    lowSupply: document.querySelector("#lowSupply"),
    shortageAreas: document.querySelector("#shortageAreas")

};


/* =========================================
   2. DEMO WATER DATA
========================================= */

const waterData = {

    level: 75,

    capacity: 100

};



/* =========================================
   3. AREA MONITORING DATA
========================================= */

const areas = [
    {
        id: "gulshan",
        name: "Gulshan-e-Iqbal",
        location: "Karachi, Pakistan",
        image: "https://i.dawn.com/primary/2022/01/61e6a295eac4f.jpg",
        availability: 92,
        status: "Available",
        type: "available",
        lastReported: "12 minutes ago"
    },
    {
        id: "north-nazimabad",
        name: "North Nazimabad",
        location: "Karachi, Pakistan",
        image: "https://upload.wikimedia.org/wikipedia/commons/7/7b/5_Star_Roundabout_North_Nazimabad_Karachi.jpg",
        availability: 78,
        status: "Available",
        type: "available",
        lastReported: "25 minutes ago"
    },
    {
        id: "korangi",
        name: "Korangi",
        location: "Karachi, Pakistan",
        image: "https://jang.com.pk/assets/uploads/magazine/2026-03-01/1560718_1147948_p001_magazine.jpg",
        availability: 38,
        status: "Low Supply",
        type: "low",
        lastReported: "18 minutes ago"
    },
    {
        id: "clifton",
        name: "Clifton",
        location: "Karachi, Pakistan",
        image: "https://pbs.twimg.com/media/EUICoqvX0AAK47K.jpg",
        availability: 12,
        status: "Shortage",
        type: "shortage",
        lastReported: "8 minutes ago"
    }
];

/* =========================================
   4. LUCIDE ICON INITIALIZATION
========================================= */

function initializeIcons() {

    if (window.lucide) {

        window.lucide.createIcons();

    }

}


/* =========================================
   5. MOBILE NAVIGATION
========================================= */

function initializeNavigation() {

    const { menuToggle, navLinks } = elements;

    if (!menuToggle || !navLinks) return;


    // Toggle mobile menu

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

        menuToggle.innerHTML = isOpen
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        initializeIcons();

    });


    // Close menu after navigation

    navLinks.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            closeNavigation();

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", event => {

        const clickedInsideMenu =
            navLinks.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInsideMenu) {

            closeNavigation();

        }

    });


    // Close menu on desktop resize

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            closeNavigation();

        }

    });

}


function closeNavigation() {

    const { menuToggle, navLinks } = elements;

    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("show");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    menuToggle.innerHTML =
        '<i data-lucide="menu"></i>';

    initializeIcons();

}


/* =========================================
   6. ACTIVE NAVIGATION
========================================= */

function initializeActiveNavigation() {

    const links = document.querySelectorAll(".nav-link");

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const currentId = entry.target.id;

            links.forEach(link => {

                const isActive =
                    link.getAttribute("href") === `#${currentId}`;

                link.classList.toggle("active", isActive);

            });

        });

    }, {

        rootMargin: "-25% 0px -65% 0px"

    });


    sections.forEach(section => {

        observer.observe(section);

    });

}


/* =========================================
   7. WATER LEVEL DISPLAY
========================================= */

function updateWaterLevel(level) {

    const safeLevel = Math.max(
        0,
        Math.min(
            waterData.capacity,
            Number(level) || 0
        )
    );

    waterData.level = safeLevel;


    if (elements.waterLevel) {

        elements.waterLevel.textContent =
            `${safeLevel}%`;

    }


    if (elements.waterProgress) {

        elements.waterProgress.style.width =
            `${safeLevel}%`;

    }


    updateWaterStatus(safeLevel);

    updateLastUpdated();

}


/* =========================================
   8. WATER STATUS
========================================= */

function updateWaterStatus(level) {

    const statusElement = elements.waterStatus;

    if (!statusElement) return;

    const statusContainer =
        statusElement.closest(".water-status-info");

    let message;
    let statusClass;


    if (level <= 20) {

        message = "Critical - Low Water";
        statusClass = "critical";

    } else if (level <= 40) {

        message = "Low Water Level";
        statusClass = "warning";

    } else if (level <= 80) {

        message = "Normal Water Level";
        statusClass = "normal";

    } else {

        message = "High Water Level";
        statusClass = "high";

    }


    statusElement.textContent = message;


    if (statusContainer) {

        statusContainer.classList.remove(
            "normal",
            "warning",
            "critical",
            "high"
        );

        if (statusClass !== "normal") {

            statusContainer.classList.add(statusClass);

        }

    }

}


/* =========================================
   9. LAST UPDATED TIME
========================================= */

function updateLastUpdated() {

    if (!elements.lastUpdated) return;

    elements.lastUpdated.textContent =
        new Date().toLocaleTimeString("en-PK", {

            hour: "2-digit",
            minute: "2-digit"

        });

}



/* =========================================
   10. RENDER AREA MONITORING CARDS
========================================= */

function renderAreas() {

    const areaList = elements.areaList;

    if (!areaList) return;

    areaList.innerHTML = areas.map(area => {

        const mapUrl =
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                area.name + ", Karachi, Pakistan"
            )}`;

        return `

            <article class="area-monitor-card">

                <!-- AREA IMAGE -->

                <div class="area-card-image">

                    <img
                        src="${escapeHTML(area.image)}"
                        alt="${escapeHTML(area.name)}, Karachi"
                        loading="lazy"
                        class="area-photo"
                    >

                    <div class="image-fallback" hidden>
                        Image unavailable
                    </div>

                    <span class="area-status-badge ${area.type}">
                        <span class="status-indicator"></span>
                        ${escapeHTML(area.status)}
                    </span>

                </div>


                <!-- AREA CONTENT -->

                <div class="area-card-content">

                    <div class="area-card-heading">

                        <div>
                            <h3>${escapeHTML(area.name)}</h3>

                            <p class="area-location">
                                <i data-lucide="map-pin"></i>
                                ${escapeHTML(area.location)}
                            </p>
                        </div>

                        <span class="area-id">
                            ${escapeHTML(area.id.toUpperCase())}
                        </span>

                    </div>


                    <!-- AVAILABILITY -->

                    <div class="availability-section">

                        <div class="availability-heading">

                            <span>Water Availability</span>

                            <strong class="${area.type}">
                                ${area.availability}%
                            </strong>

                        </div>

                        <div
                            class="availability-track"
                            role="progressbar"
                            aria-label="${escapeHTML(area.name)} water availability"
                            aria-valuemin="0"
                            aria-valuemax="100"
                            aria-valuenow="${area.availability}"
                        >

                            <div
                                class="availability-fill ${area.type}"
                                style="width: ${area.availability}%"
                            ></div>

                        </div>

                    </div>


                    <!-- LAST REPORTED -->

                    <div class="area-card-footer">

                        <div class="last-reported">

                            <i data-lucide="clock"></i>

                            <span>
                                Last reported:
                                <strong>
                                    ${escapeHTML(area.lastReported)}
                                </strong>
                            </span>

                        </div>

                        <a
                            href="${mapUrl}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="area-details-btn"
                            aria-label="View ${escapeHTML(area.name)} on map"
                        >
                            View Details
                            <i data-lucide="arrow-up-right"></i>
                        </a>

                    </div>

                </div>

            </article>

        `;

    }).join("");


    // Graceful image fallback

    areaList.querySelectorAll(".area-photo").forEach(image => {

        image.addEventListener("error", () => {

            image.hidden = true;

            const fallback =
                image.parentElement.querySelector(".image-fallback");

            if (fallback) {
                fallback.hidden = false;
            }

        }, { once: true });

    });


    initializeIcons();

}


/* =========================================
   11. UPDATE STATISTICS
========================================= */

function updateStatistics() {

    const total = areas.length;

    const available = areas.filter(
        area => area.type === "available"
    ).length;

    const low = areas.filter(
        area => area.type === "low"
    ).length;

    const shortage = areas.filter(
        area => area.type === "shortage"
    ).length;


    if (elements.totalAreas) {

        elements.totalAreas.textContent =
            String(total).padStart(2, "0");

    }


    if (elements.availableAreas) {

        elements.availableAreas.textContent =
            String(available).padStart(2, "0");

    }


    if (elements.lowSupply) {

        elements.lowSupply.textContent =
            String(low).padStart(2, "0");

    }


    if (elements.shortageAreas) {

        elements.shortageAreas.textContent =
            String(shortage).padStart(2, "0");

    }

}


/* =========================================
   12. SAFE HTML TEXT
========================================= */

function escapeHTML(value) {

    return String(value).replace(
        /[&<>"']/g,
        character => ({

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"

        })[character]
    );

}


/* =========================================
   13. REPORT MODAL
========================================= */

function initializeReportModal() {

    const modal = elements.modal;

    if (!modal) return;


    // Open modal from all report buttons

    elements.reportButtons.forEach(button => {

        if (!button) return;

        button.addEventListener("click", () => {

            openReportModal();

        });

    });


    // Close button

    if (elements.closeModal) {

        elements.closeModal.addEventListener(
            "click",
            closeReportModal
        );

    }


    // Close by clicking overlay

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            closeReportModal();

        }

    });


    // Close by Escape key

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("active")
        ) {

            closeReportModal();

        }

    });

}



function openReportModal() {

    const modal = elements.modal;

    if (!modal) return;

    closeNavigation();

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    if (elements.formMessage) {
        elements.formMessage.textContent = "";
        elements.formMessage.className = "form-message";
    }

    elements.closeModal?.focus();
}

function closeReportModal() {

    const modal = elements.modal;

    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


/* =========================================
   14. REPORT FORM
========================================= */

function initializeReportForm() {

    const form = elements.reportForm;

    if (!form) return;


    form.addEventListener("submit", event => {

        event.preventDefault();


        const area = document.querySelector("#area");
        const issue = document.querySelector("#issue");
        const details = document.querySelector("#details");

        const message = elements.formMessage;


        if (!area || !issue || !message) return;


        if (!area.value || !issue.value) {

            showFormMessage(
                "Please select your area and issue type.",
                "error"
            );

            return;

        }


        const report = {

            area: area.value,
            issue: issue.value,
            details: details?.value.trim() || "",

            submittedAt: new Date().toISOString()

        };


        // Demo submission only.
        // Backend integration will be added later.

        console.log("CHASMA Demo Report:", report);


        showFormMessage(
            "Your demo report has been prepared successfully. Backend submission is not connected yet.",
            "success"
        );


        form.reset();

    });

}


function showFormMessage(message, type) {

    const messageElement = elements.formMessage;

    if (!messageElement) return;

    messageElement.textContent = message;

    messageElement.className =
        `form-message ${type}`;

}


/* =========================================
   15. INITIALIZE APPLICATION
========================================= */

function initializeChasma() {

    initializeIcons();

    initializeNavigation();

    initializeActiveNavigation();

    initializeReportModal();

    initializeReportForm();


    // Initial demo water level

    updateWaterLevel(75);


    // Render sample area information

    renderAreas();

    updateStatistics();


    console.log(
        "CHASMA Smart Water Monitoring Initialized Successfully."
    );

    console.log(
        "Note: Current water and area records are demonstration data."
    );

}


/* =========================================
   16. START APPLICATION
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeChasma
    );

} else {

    initializeChasma();

}
