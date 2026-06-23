// Strapi API Configuration
const API_URL = 'http://localhost:1337/api';

// Fetch function with populate
async function fetchAPI(endpoint, populate = '*') {
    const url = `${API_URL}/${endpoint}?populate=${populate}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API Fetch Error:', error);
        return null;
    }
}

// Get homepage data
export async function getHomepage() {
    return await fetchAPI('homepage');
}

// Get all fighters
export async function getFighters() {
    return await fetchAPI('fighters');
}

// Get all news
export async function getNews() {
    return await fetchAPI('news');
}

// Get all fight cards
export async function getFightCards() {
    return await fetchAPI('fight-cards');
}

// Get all predictions
export async function getPredictions() {
    return await fetchAPI('predictions');
}