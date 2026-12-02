const DB_API = import.meta.env.VITE_WEB_SERVICE

const API_URL = `${DB_API}/api/wonder`

interface NewWonder {
    name: string,
    country: string,
    year: number,
    era: string,
    survived: boolean
}

export async function getWonders() {

    const response = await fetch(API_URL)
    const result = await response.json();


    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`)
    }

    return result.data


}

export async function createWonder(wonder: NewWonder) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(wonder)
    });

    if (!response.ok) {
        throw new Error("Could not create wonder")
    }

    const result = await response.json();
    return result.data
}

export async function updateWonder(id: string, wonder: Partial<NewWonder>) {
    const response = await fetch(API_URL, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(wonder)
    });

    if (!response.ok) {
        throw new Error("Wonder could not be updated")
    }

    const result = await response.json();
    return result.data
}

export async function deleteWonder(id: string) {
    const response = await fetch(API_URL, {
        method: "DELETE"
    })

    if (!response.ok) {
        throw new Error("Could not delete wonder")
    }

    const result = await response.json();
    return result.data
}