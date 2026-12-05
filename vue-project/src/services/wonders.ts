const DB_API = import.meta.env.VITE_WEB_SERVICE

const API_URL = `${DB_API}/api/wonder`

interface NewWonder {
    name: string,
    country: string,
    year: number,
    era: string,
    survived: boolean,
    image: string,
}

//GET all
export async function getWonders() {

    const response = await fetch(API_URL)
    const result = await response.json();


    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`)
    }

    return result.data

}

//GET specific
export async function getWonderById(id: string) {
    const response = await fetch(`${API_URL}/${id}`);
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Could not fetch wonder")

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

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Could not create wonder")
    }


    return result.data
}

export async function updateWonder(id: string, wonder: Partial<NewWonder>) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(wonder)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Wonder could not be updated")
    }


    return result.data
}  

export async function deleteWonder(id: string) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Could not delete wonder")
    }


    return result.data
}