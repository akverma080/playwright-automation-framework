
import { APIRequestContext, APIResponse } from '@playwright/test';

export interface userData {
    name: string;
    email: string;
    role: string;
}
export const apiStatus = {
    OK: 200,
    CREATED: 201,
}

export class APIUtils {

    private request: APIRequestContext;

    private baseURL = 'https://targetqa.com';

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    private API_TOKEN = ''

    getHeaders() {
        return {
            'x-api-key': process.env.API_KEY!,
            'Authorization': `Bearer ${this.API_TOKEN}`,
            'Content-Type': 'application/json'
        }
    }

    async login(): Promise<void> {     

        const response = await this.request.post(
            `${this.baseURL}/api/practice/perf/login`, {

            data: {
                username: process.env.ADMIN_EMAIL,
                password: process.env.ADMIN_PASSWORD
            }
        }
        );

        if (response.ok()) {
            const data = await response.json();      

            this.API_TOKEN = data.token;
        } else {
            throw new Error(`Login failed: ${response.status()}`);
        }
    }

    // GET USER
    async getUser(id: number): Promise<APIResponse> {
        await this.login()
        return await this.request.get(
            `${this.baseURL}/api/practice/users/${id}`,
            {
                headers: this.getHeaders()
            }
        );
    }

    // POST USER
    async createUser(userData: userData): Promise<APIResponse> {
            await this.login()
        return await this.request.post(
            `${this.baseURL}/api/practice/users/`,
            {
                headers: this.getHeaders(),
                data: userData
            }
        );
    }



}
