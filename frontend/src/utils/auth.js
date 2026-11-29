const API_URL = import.meta.env.VITE_API_URL;

export async function checkSession() {
    let response = await fetch(`${API_URL}/auth/me`, {
        credentials: "include",
    });

    if (response.status === 401) {
        const refreshResponse = await fetch(
            `${API_URL}/auth/refresh-token`,
            {
                method: "POST",
                credentials: "include",
            }
        );

        if (refreshResponse.status === 401) {
            return false;
        }

        if (!refreshResponse.ok) {
            throw new Error("Unable to refresh session");
        }

        response = await fetch(`${API_URL}/auth/me`, {
            credentials: "include",
        });
    }

    if (response.ok) return true;

    if (response.status === 401) return false;

    throw new Error("Unable to verify session");
}

export async function logoutUser() {

    const response = await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Logout failed. Please try again.");
    }
}
