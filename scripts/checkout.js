import {renderCartSummary} from "./checkout/orderSummary.js"; 
import {renderPaymentSummary} from "./checkout/paymentSummary.js"
//import '../data/cart-class.js';
//import '../data/backend-practice.js';
import { loadProducts, loadProductsFetch } from "../data/products.js";

async function loadPage() { // kind of like promise shortcut
    await loadProductsFetch(); // same as .then
    
    const value = await new Promise((resolve) => { // await only inside async function
        loadCart(() => {
            // finished loading
            resolve('random ahh value');
        });
    });

    renderCartSummary();
    renderPaymentSummary();

    return 'value1';
}

loadPage().then((value) => {
    
});

/*
Promise.all([ // Promise.all loads all promises together instead of one by one
    new Promise((resolve) => {
        loadProducts(() => {
            // finished loading
            resolve();
        });
    }), 
    new Promise((resolve) => {
        loadCart(() => {
            // finished loading
            resolve();
        });
    })

]).then(() => {
    renderCartSummary();
    renderPaymentSummary();
});
*/

new Promise((resolve) => { // resolve determines when to go next step
    // runs immediately
    loadProducts(() => {
        // finished loading
        resolve();
    });
/*
}).then(() => {
    return new Promise((resolve) => {
        // can load cart here and cart will load after products
    });
*/
}).then(() => {
    // next step
    renderCartSummary();
    renderPaymentSummary();
})


/* loadProducts(() => {
    renderCartSummary();
    renderPaymentSummary();
}); 
loadProducts and Promise are actually operating at the same time - Promise creates a separate thread of code
*/