//If form data doesn't contain any file field
export async function createRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`, {
            method: "POST",
            headers: {
                "content-type": "application/json",
                "authorization":localStorage.getItem("token") || import.meta.env.VITE_APP_PUBLIC_TOKEN
            },
            body: JSON.stringify(payload)
        })
        response = await response.json()
        return response.data
    } catch (error) {
        console.log(error)
        return []
    }
}

//If form data  contain any file field i.e for data fields
export async function createMultipartRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`, {
            method: "POST",
            headers: {
    
            "authorization":localStorage.getItem("token") || import.meta.env.VITE_APP_PUBLIC_TOKEN

            },
            body: payload
        })
        response = await response.json()
        return response.data
    } catch (error) {
        console.log(error)
        return []
    }
}

export async function getRecord(collection) {
    let url = `${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`
     if((collection === "cart" || collection === "wishlist") || (collection === "checkout" && localStorage.getItem
        ("role") === "Buyer"))
        url = `${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/user/${localStorage.getItem("userid")}`
    try {
        let response = await fetch(url, {
            method: "GET",
            headers: {
                "content-type": "application/json",
                 "authorization":localStorage.getItem("token") || import.meta.env.VITE_APP_PUBLIC_TOKEN

            }
        })
        response = await response.json()
        return response.data
    } catch (error) {
        console.log(error)
        return []
    }
}

//If form data doesn't contain any file field
export async function updateRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${payload._id}`, {
            method: "PUT",
            headers: {
                "content-type": "application/json",
                 "authorization":localStorage.getItem("token") || import.meta.env.VITE_APP_PUBLIC_TOKEN

            },
            body: JSON.stringify(payload)
        })
        response = await response.json()
        return response.data
    } catch (error) {
        console.log(error)
        return []
    }
}

//If form data  contain any file field i.e for data fields
export async function updateMultipartRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${payload.get("_id")}`, {
            method: "PUT",
            headers: {
                "authorization":localStorage.getItem("token") || import.meta.env.VITE_APP_PUBLIC_TOKEN

            },
            body: payload
        })
        response = await response.json()
        return response.data
    } catch (error) {
        console.log(error)
        return []
    }
}

export async function deleteRecord(collection, payload) {
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${payload._id}`, {
            method: "DELETE",
            headers: {
                "content-type": "application/json",
                "authorization":localStorage.getItem("token") || import.meta.env.VITE_APP_PUBLIC_TOKEN

            }
        })
        response = await response.json()
        return response.data
    } catch (error) {
        
        return []
    }
}
