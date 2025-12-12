/**
 * API Client - Handles all backend API communication
 */

const API_BASE_URL = 'http://localhost:8000/api/v1';

const ApiClient = {
    // Token management
    getAccessToken() {
        return localStorage.getItem('access_token');
    },

    getRefreshToken() {
        return localStorage.getItem('refresh_token');
    },

    setTokens(accessToken, refreshToken) {
        localStorage.setItem('access_token', accessToken);
        localStorage.setItem('refresh_token', refreshToken);
    },

    clearTokens() {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    },

    /**
     * Make authenticated API request
     */
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const accessToken = this.getAccessToken();

        const headers = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        if (accessToken) {
            headers['Authorization'] = `Bearer ${accessToken}`;
        }

        try {
            const response = await fetch(url, {
                ...options,
                headers,
            });

            // Handle 401 - try to refresh token
            if (response.status === 401 && this.getRefreshToken()) {
                const refreshed = await this.refreshAccessToken();
                if (refreshed) {
                    // Retry original request with new token
                    headers['Authorization'] = `Bearer ${this.getAccessToken()}`;
                    const retryResponse = await fetch(url, { ...options, headers });
                    return this.handleResponse(retryResponse);
                }
            }

            return this.handleResponse(response);
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    },

    async handleResponse(response) {
        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw {
                status: response.status,
                message: data.detail || 'Request failed',
                data
            };
        }

        return data;
    },

    /**
     * Refresh access token
     */
    async refreshAccessToken() {
        const refreshToken = this.getRefreshToken();
        if (!refreshToken) return false;

        try {
            const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refresh_token: refreshToken })
            });

            if (response.ok) {
                const data = await response.json();
                this.setTokens(data.access_token, data.refresh_token);
                return true;
            }

            this.clearTokens();
            return false;
        } catch (error) {
            console.error('Token refresh failed:', error);
            this.clearTokens();
            return false;
        }
    },

    // ============================================================================
    // Authentication Endpoints
    // ============================================================================

    async register(userData) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    },

    async login(email, password) {
        const response = await this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });

        this.setTokens(response.access_token, response.refresh_token);
        return response;
    },

    async demoLogin() {
        const response = await this.request('/auth/demo-login', {
            method: 'POST'
        });

        this.setTokens(response.access_token, response.refresh_token);
        return response;
    },

    async logout() {
        this.clearTokens();
    },

    // ============================================================================
    // User Endpoints
    // ============================================================================

    async getCurrentUser() {
        return this.request('/users/me');
    },

    async updateProfile(userData) {
        return this.request('/users/me', {
            method: 'PUT',
            body: JSON.stringify(userData)
        });
    },

    async getUserStats() {
        return this.request('/users/me/stats');
    },

    async getPreferences() {
        return this.request('/users/me/preferences');
    },

    async updatePreferences(preferences) {
        return this.request('/users/me/preferences', {
            method: 'PUT',
            body: JSON.stringify(preferences)
        });
    },

    // ============================================================================
    // Quiz Endpoints
    // ============================================================================

    async submitQuiz(quizData) {
        return this.request('/quizzes/submit', {
            method: 'POST',
            body: JSON.stringify(quizData)
        });
    },

    async getQuizHistory(limit = 10) {
        return this.request(`/quizzes/history?limit=${limit}`);
    },

    async getQuizStats(category = null) {
        const url = category ? `/quizzes/stats?category=${category}` : '/quizzes/stats';
        return this.request(url);
    },

    // ============================================================================
    // Flashcard Endpoints
    // ============================================================================

    async reviewFlashcard(reviewData) {
        return this.request('/flashcards/review', {
            method: 'POST',
            body: JSON.stringify(reviewData)
        });
    },

    async getDeckProgress(deckId) {
        return this.request(`/flashcards/deck/${deckId}/progress`);
    },

    async getDueCards(deckId) {
        return this.request(`/flashcards/deck/${deckId}/due`);
    },

    async getDeckStats(deckId) {
        return this.request(`/flashcards/deck/${deckId}/stats`);
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ApiClient;
}
