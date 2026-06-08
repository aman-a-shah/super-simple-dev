// UNIT TESTS

import { addToCart, cart, loadFromStorage } from "../../data/cart.js";

describe('test suite: addToCart', () => {
    it('adds an existing item to cart', () => {
        spyOn(localStorage, 'setItem'); // mock item that doesn't change actual

        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity: 1, 
                deliveryOptionId: '1'
            }]);
        });
        loadFromStorage();

        addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart.length).toEqual(2); // checeking is expected is same as actual
        expect(localStorage.setItem).toHaveBeenCalledTimes();
        expect(cart[1].productId === 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    });

    it('adds a new product to the cart', () => {
        spyOn(localStorage, 'setItem');

        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([]);
        });
        loadFromStorage();

        addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart.length).toEqual(2);
        expect(localStorage.setItem).toHaveBeenCalledTimes();
        expect(cart[1].productId === 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    });
});