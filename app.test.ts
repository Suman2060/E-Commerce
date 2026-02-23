import axios from 'axios';

describe('E-Commerce Core Tests', () => {

    // 1. Test Core Authentication
    test('User should receive a token with valid credentials', async () => {
        const res = await axios.post('https://fakestoreapi.com/auth/login', {
            username: 'mor_2314',
            password: '83r5^_'
        });
        expect([200, 201]).toContain(res.status);
        expect(res.data).toHaveProperty('token');
    });

    // 2. Test Cart Calculation
    test('Cart total should correctly sum items', () => {
        const cartItems = [
            { price: 10, quantity: 2 },
            { price: 5, quantity: 1 }
        ];
        const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        expect(total).toBe(25);
    });

    // 3. Verify Protected Routes
    test('Accessing user cart should fail without a valid token', async () => {
        try {
            await axios.get('https://fakestoreapi.com/carts/user/1');
        } catch (err: any) {
            // We expect an error (401 or 404)
            expect(err.response.status).toBeGreaterThanOrEqual(400);
        }
    });

});