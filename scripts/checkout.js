import {renderCartSummary} from "./checkout/orderSummary.js"; 
import {renderPaymentSummary} from "./checkout/paymentSummary.js"
//import '../data/cart-class.js';
//import '../data/backend-practice.js';
import { loadProducts } from "../data/products.js";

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