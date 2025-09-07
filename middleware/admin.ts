// import cookie from 'js-cookie';

// export default function () {



//     const myCookieValue = cookie.get('authToken');

//     if (myCookieValue != null) {
//         const userAuthStore = useUserStore(); // use your Pinia store
//         userAuthStore.setAdminToken(myCookieValue); // call the mutation to set the token
//     } else {
//         console.log('not logged');
//     }
// }


// export default function () {
//     export default function () {
//         if (typeof window !== 'undefined') {
//             console.log("[Middleware] Just Auth User");

//             // Retrieve authToken from sessionStorage
//             const mySessionToken = sessionStorage.getItem('authToken');

//             if (mySessionToken != null) {
//                 const userAuthStore = useUserStore(); // use your Pinia store
//                 userAuthStore.setToken(mySessionToken); // call the mutation to set the token
//             } else {
//                 console.log('not logged');
//             }
//         }
//     }

