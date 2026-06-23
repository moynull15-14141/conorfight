import { getHomepage, getFighters, getNews } from './api.js';

// Countdown Timer
function startCountdown(eventDate) {
    const targetDate = new Date(eventDate).getTime();
    const timerInterval = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(timerInterval);
            document.getElementById('countdown').innerHTML = '🔥 Event Started!';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = String(days).padStart(2, '0');
        document.getElementById('hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
        document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
    }, 1000);
}

// Render Hero Section
function renderHero(hero) {
    if (!hero) return;
    document.querySelector('#hero h1').innerText = hero.heroTitle || 'ConorFight';
    document.querySelector('#hero p').innerText = hero.heroSubtitle || 'Latest UFC News & Predictions';
    if (hero.heroImage?.url) {
        document.querySelector('#hero').style.backgroundImage = `url(${hero.heroImage.url})`;
    }
}

// Render Countdown
function renderCountdown(countdown) {
    if (!countdown || !countdown.enabled) {
        document.getElementById('countdown-section').style.display = 'none';
        return;
    }
    document.querySelector('#countdown-section .event-name').innerText = countdown.eventName || 'UFC Event';
    document.querySelector('#countdown-section .fighter-a').innerText = countdown.fighterA?.name || 'Fighter A';
    document.querySelector('#countdown-section .fighter-b').innerText = countdown.fighterB?.name || 'Fighter B';
    if (countdown.eventDate) {
        startCountdown(countdown.eventDate);
    }
}

// Render News
function renderNews(newsItems) {
    const container = document.getElementById('news-container');
    if (!container || !newsItems || newsItems.length === 0) {
        container.innerHTML = '<p>No news available</p>';
        return;
    }
    container.innerHTML = newsItems.slice(0, 6).map(item => `
        <div class="news-card">
            ${item.featuredImage?.url ? `<img src="${item.featuredImage.url}" alt="${item.title}">` : ''}
            <h3>${item.title}</h3>
            <p>${item.excerpt || ''}</p>
            <a href="/news/${item.slug}">Read More →</a>
        </div>
    `).join('');
}

// Render Fighters
function renderFighters(fighters) {
    const container = document.getElementById('fighters-container');
    if (!container || !fighters || fighters.length === 0) {
        container.innerHTML = '<p>No fighters available</p>';
        return;
    }
    container.innerHTML = fighters.slice(0, 4).map(fighter => `
        <div class="fighter-card">
            ${fighter.image?.url ? `<img src="${fighter.image.url}" alt="${fighter.name}">` : ''}
            <h4>${fighter.name}</h4>
            <p>${fighter.weight_class || ''} · ${fighter.nationality || ''}</p>
            <span class="record">${fighter.wins}-${fighter.losses}-${fighter.draws || 0}</span>
        </div>
    `).join('');
}

// Load Homepage
async function loadHomepage() {
    try {
        const data = await getHomepage();
        if (!data || !data.data || !data.data.attributes) {
            console.error('No homepage data');
            return;
        }

        const attrs = data.data.attributes;
        
        // Render Hero
        renderHero({
            heroTitle: attrs.heroTitle,
            heroSubtitle: attrs.heroSubtitle,
            heroImage: attrs.heroImage?.data?.attributes
        });

        // Render Countdown
        renderCountdown({
            enabled: attrs.countdownSection?.enabled,
            eventName: attrs.countdownSection?.eventName,
            eventDate: attrs.countdownSection?.eventDate,
            fighterA: attrs.countdownSection?.fighterA?.data?.attributes,
            fighterB: attrs.countdownSection?.fighterB?.data?.attributes
        });

        // Fetch and render News
        const newsData = await getNews();
        if (newsData && newsData.data) {
            renderNews(newsData.data.map(item => ({
                title: item.attributes.title,
                slug: item.attributes.slug,
                excerpt: item.attributes.excerpt,
                featuredImage: item.attributes.featuredImage?.data?.attributes
            })));
        }

        // Fetch and render Fighters
        const fightersData = await getFighters();
        if (fightersData && fightersData.data) {
            renderFighters(fightersData.data.map(item => ({
                name: item.attributes.name,
                weight_class: item.attributes.weight_class,
                nationality: item.attributes.nationality,
                wins: item.attributes.wins,
                losses: item.attributes.losses,
                draws: item.attributes.draws,
                image: item.attributes.image?.data?.attributes
            })));
        }

    } catch (error) {
        console.error('Homepage load error:', error);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', loadHomepage);