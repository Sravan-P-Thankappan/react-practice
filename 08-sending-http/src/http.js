export async function getPlaces() {
    const res = await fetch('http://localhost:3000/places');
    const data = await res.json();
    if (!res.ok) {
        throw new Error('Could not fetch places')
    }
    return data.places;
}

export async function getPlace() {
    const res = await fetch('http://localhost:3000/user-places');
    const data = await res.json();
    if (!res.ok) {
        throw new Error('Could not fetch places')
    }
    return data.places;
}

export async function addPlace(places) {
    const res = await fetch('http://localhost:3000/user-places', {
        method: 'PUT',
        body: JSON.stringify({places}),
        headers: {
            'Content-Type': 'application/json'
        }
    });
    const data = await res.json();
    if (!res.ok) {
        throw new Error('Could not update places')
    }
    return data.message;
}