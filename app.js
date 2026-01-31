// Sample data
const events = [
    {
        id: 1,
        title: 'Dubai to Abu Dhabi',
        type: 'car',
        icon: '🚗',
        date: 'Feb 2, 2026',
        time: '10:00 AM',
        destination: 'Abu Dhabi',
        origin: 'Dubai',
        spots: 3,
        totalSpots: 4,
        cost: 50,
        host: 'Sarah Ahmed',
        avatar: '👩🏻',
        rating: 4.8,
        description: 'Road trip to Abu Dhabi for the weekend. Splitting fuel costs. Leaving from Dubai Marina.',
        verified: true
    },
    {
        id: 2,
        title: 'Flight to Istanbul',
        type: 'plane',
        icon: '✈️',
        date: 'Feb 5, 2026',
        time: '6:30 PM',
        destination: 'Istanbul, Turkey',
        origin: 'Dubai International',
        spots: 2,
        totalSpots: 4,
        cost: 450,
        host: 'Mohammed Ali',
        avatar: '👨🏽',
        rating: 5.0,
        description: 'Group booking for Istanbul. Turkish Airlines. 5-day trip. Hotel arrangements can be shared too.',
        verified: true
    },
    {
        id: 3,
        title: 'Bus to Muscat',
        type: 'bus',
        icon: '🚌',
        date: 'Feb 1, 2026',
        time: '7:00 AM',
        destination: 'Muscat, Oman',
        origin: 'Dubai',
        spots: 5,
        totalSpots: 8,
        cost: 80,
        host: 'Fatima Hassan',
        avatar: '👩🏽',
        rating: 4.9,
        description: 'Weekend getaway to Muscat. Comfortable bus with WiFi. Planning to visit the Grand Mosque and souks.',
        verified: true
    },
    {
        id: 4,
        title: 'Fujairah Beach House',
        type: 'accommodation',
        icon: '🏠',
        date: 'Feb 8-10, 2026',
        time: 'Check-in 3 PM',
        destination: 'Fujairah',
        origin: 'Dubai',
        spots: 2,
        totalSpots: 6,
        cost: 200,
        host: 'Alex Chen',
        avatar: '👨🏻',
        rating: 4.7,
        description: 'Beach house rental for the weekend. Private pool, BBQ area. Need 2 more people to split the cost.',
        verified: false
    }
];

let likedEvents = {};

// Populate events
function populateEvents() {
    const container = document.getElementById('eventsList');
    container.innerHTML = events.map(event => `
        <div class="event-card" onclick="showEventDetail(${event.id})">
            <div class="event-header ${event.type}">
                <div class="event-header-content">
                    <div class="event-top">
                        <div class="event-icon-box">
                            <div class="event-icon">${event.icon}</div>
                            <div>
                                <div class="event-title">${event.title}</div>
                                <div class="event-host">${event.host}</div>
                            </div>
                        </div>
                        <button class="like-btn" onclick="event.stopPropagation(); toggleLike(${event.id})">
                            ${likedEvents[event.id] ? '❤️' : '🤍'}
                        </button>
                    </div>
                    <div class="event-route">📍 ${event.origin} → ${event.destination}</div>
                </div>
            </div>
            <div class="event-body">
                <div class="event-details">
                    <div class="event-datetime">
                        <span>📅 ${event.date}</span>
                        <span>🕐 ${event.time}</span>
                    </div>
                    ${event.verified ? '<div class="verified-badge">✓ Verified</div>' : ''}
                </div>
                <div class="event-footer">
                    <div class="event-spots">
                        <div class="spots-info">
                            <span>👥</span>
                            <span style="font-weight:600;color:#1a1a1a">${event.spots}/${event.totalSpots}</span>
                            <span style="font-size:13px;color:#6b7280">spots</span>
                        </div>
                        <div class="rating">
                            ⭐ <span style="font-weight:600;font-size:13px">${event.rating}</span>
                        </div>
                    </div>
                    <div class="event-price">
                        <div class="price-amount">AED ${event.cost}</div>
                        <div class="price-label">per person</div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function toggleLike(id) {
    likedEvents[id] = !likedEvents[id];
    populateEvents();
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    window.scrollTo(0, 0);
}

function showEventDetail(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    // Update header
    const detailHeader = document.getElementById('detailHeader');
    detailHeader.className = `detail-header ${event.type}`;
    
    document.getElementById('detailIcon').textContent = event.icon;
    document.getElementById('detailTitle').textContent = event.title;
    document.getElementById('detailRoute').textContent = `${event.origin} → ${event.destination}`;

    // Update content
    document.getElementById('detailContent').innerHTML = `
        <div class="info-card">
            <div class="host-info">
                <div class="host-left">
                    <div class="host-avatar">${event.avatar}</div>
                    <div>
                        <div class="host-name">${event.host}</div>
                        <div class="host-badges">
                            <div class="rating">⭐ <span style="font-weight:600;font-size:13px">${event.rating}</span></div>
                            ${event.verified ? '<span class="verified-badge">✓ Verified</span>' : ''}
                        </div>
                    </div>
                </div>
                <button class="view-profile-btn">View</button>
            </div>
        </div>

        <div class="info-card">
            <h3 class="info-title">Trip Details</h3>
            <div class="detail-item">
                <div class="detail-item-icon">📅</div>
                <div>
                    <div class="detail-item-label">Date & Time</div>
                    <div class="detail-item-value">${event.date} at ${event.time}</div>
                </div>
            </div>
            <div class="detail-item">
                <div class="detail-item-icon">👥</div>
                <div>
                    <div class="detail-item-label">Available Spots</div>
                    <div class="detail-item-value">${event.spots} out of ${event.totalSpots} remaining</div>
                </div>
            </div>
            <div class="detail-item">
                <div class="detail-item-icon">💰</div>
                <div>
                    <div class="detail-item-label">Cost per Person</div>
                    <div class="detail-item-value">AED ${event.cost}</div>
                </div>
            </div>
        </div>

        <div class="info-card">
            <h3 class="info-title">About This Trip</h3>
            <p class="description-text">${event.description}</p>
        </div>

        <div class="info-card" style="margin-bottom:100px">
            <div class="members-header">
                <h3 class="info-title" style="margin:0">Going (${event.totalSpots - event.spots})</h3>
                <button class="see-all-btn">See All</button>
            </div>
            <div class="member-avatars">
                <div class="member-avatar">👨🏽</div>
                <div class="member-avatar">👩🏻</div>
                <div class="member-avatar">👨🏻</div>
            </div>
        </div>
    `;

    showScreen('detailScreen');
}

// Initialize
populateEvents();
