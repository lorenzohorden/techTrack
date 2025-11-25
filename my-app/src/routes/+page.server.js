import { PRIVATE_BEARER, PRIVATE_KEY } from "$env/static/private"

export async function load() {
    const tokenUrl = "https://api.themoviedb.org/3/authentication/token/new"

    const baseHeaders = {
        accept: "application/json",
        Authorization: `Bearer ${PRIVATE_BEARER}`
    };

    // get token
    const tokenRes = await fetch(tokenUrl, { headers: baseHeaders })
    const tokenData = await tokenRes.json()

    console.log(tokenData)

    
    return {tokenData}
}
