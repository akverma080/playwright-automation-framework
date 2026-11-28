import { test, expect } from '@playwright/test';
import { API_ROUTES } from '../../config/routes';
import  { apiStatus, APIUtils } from '../../api/apiUtils';

test.describe('User Details API Tests', () => {

    test('should fetch user details by ID', async ({ request }) => {
        const userId = 1; // Example user ID
        const api = new APIUtils(request);
        const response = await api.getUser(userId);      
        expect(response.status()).toBe(apiStatus.OK);
        const userDetails = await response.json()
          console.log(userDetails)
        expect(userDetails.name).toBeDefined()
    })


})