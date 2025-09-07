import cookie from 'js-cookie';
import { useUserStore } from '~/stores/user'; // Adjust the path as necessary

export default async function ({ store, redirect }) {
    console.log("[Middleware] Just Auth User");

    const myCookieValue = cookie.get('authToken');

    if (myCookieValue != null) {
        const userAuthStore = useUserStore(); // use your Pinia store

        // Assuming setToken is an async action or involves async operations
        await userAuthStore.setToken(myCookieValue); // wait for the token to be set

        console.log('Token set successfully');
    } else {
        console.log('No auth token found');
    }
}
