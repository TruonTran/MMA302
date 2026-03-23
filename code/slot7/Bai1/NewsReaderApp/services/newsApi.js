// import { CATEGORIES } from '../constants/categories';
// const API_KEY = 'cc48d8c4050f4d72a0f80ce7df688707'; // Thay bằng API thật
// const BASE_URL = 'https://newsapi.org/v2';
// export async function fetchNewsByCategory() {
//     const sections = await Promise.all(
//         CATEGORIES.map(async (cat) => {
//             const res = await fetch(`${BASE_URL}/topheadlines?category=${cat}&country=us&apiKey=${API_KEY}`);
//             const json = await res.json();
//             return { title: cat.toUpperCase(), data: json.articles };
//         })
//     );
//     return sections;
// }
// export async function fetchMoreNews(category, page = 2) {
//     const res = await fetch(`${BASE_URL}/topheadlines?category=${category}&country=us&page=${page}&apiKey=${API_KEY}`);
//     const json = await res.json();
//     return json.articles;
// }

import { CATEGORIES } from '../constants/categories';

const API_KEY = 'cc48d8c4050f4d72a0f80ce7df688707';
const BASE_URL = 'https://newsapi.org/v2';

async function fetchCategory(cat, page = 1) {
    const url =
        `${BASE_URL}/everything` +
        `?q=${cat}` +
        `&page=${page}` +
        `&pageSize=10` +
        `&sortBy=publishedAt` +
        `&language=en` +
        `&apiKey=${API_KEY}`;

    const res = await fetch(url);
    const json = await res.json();

    if (json.status !== 'ok') {
        console.log('NEWS API ERROR:', json);
        return [];
    }

    return json.articles || [];
}

// ❗ KHÔNG dùng Promise.all
export async function fetchNewsByCategory() {
    const sections = [];

    for (const cat of CATEGORIES) {
        const articles = await fetchCategory(cat, 1);
        sections.push({
            title: cat.toUpperCase(),
            data: articles,
        });

        // tránh rate limit
        await new Promise((r) => setTimeout(r, 500));
    }

    return sections;
}

export async function fetchMoreNews(category, page) {
    return await fetchCategory(category, page);
}
