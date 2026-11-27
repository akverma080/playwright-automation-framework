import { test, expect } from '@playwright/test';
import { API_ROUTES } from '../../config/routes';
import  { apiStatus, APIUtils, userData } from '../../api/apiUtils';

const date = new Date();

const createUser: userData ={
  "name": "Jane Tester",
  "email": `jane.tester+${date.getTime()}@example.com`,
  "role": "editor"
}

test.describe('Create User API Tests', () => {

    test('should create a new user', async ({ request }) => {        
        const api = new APIUtils(request);
        const response = await api.createUser(createUser); 
        expect(response.status()).toBe(apiStatus.CREATED);
        const userDetails = await response.json()        
        expect(userDetails.name).toBe(createUser.name)
        expect(userDetails.email).toBe(createUser.email)
        expect(userDetails.role).toBe(createUser.role)
    })

})