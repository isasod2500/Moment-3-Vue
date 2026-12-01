const DB_API = import.meta.env.WEB_SERVICE

export async function getWonders() {

    const response = await fetch(`${DB_API}/wonders`)


    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`)
    }

    return await response.json();


}