
import { APIRequestContext, APIResponse } from '@playwright/test';
import { TestLogger } from './testLogger';
import { API_ROUTES } from '../config/routes';
export interface userData {
    name: string;
    email: string;
    role: string;
}

export const apiStatus = {
    OK: 200,
    CREATED: 201,
};

export class APIUtils {

    private request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    private API_TOKEN = '';

    private async logResponse(
        method: string,
        url: string,
        response: APIResponse
    ) {
        const body = await response.text();

        TestLogger.response(
            response.status(),
            body ? JSON.parse(body) : 'Empty response'
        );

        if (response.ok()) {
            TestLogger.pass(`${method} ${url} - API successful`);
        } else {
            TestLogger.fail(`${method} ${url} - API failed`);
        }
    }

    getHeaders() {
        return {
            'x-api-key': process.env.API_KEY!,
            'Authorization': `Bearer ${this.API_TOKEN}`,
            'Content-Type': 'application/json'
        };
    }

    // LOGIN
    async login(): Promise<void> {

        const url = API_ROUTES.AUTH.LOGIN;

        const payload = {
            username: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD
        };

        TestLogger.request('POST', url, {
            username: payload.username,
            password: '******'
        });

        const response = await this.request.post(url, {
            data: payload
        });

        await this.logResponse('POST', url, response);

        if (response.ok()) {
            const data = await response.json();
            this.API_TOKEN = data.token;

            TestLogger.pass('Authentication token generated');
        } else {
            throw new Error(`Login failed: ${response.status()}`);
        }
    }

    // GET USER
    async getUser(id: number): Promise<APIResponse> {

        await this.login();

        const url = API_ROUTES.USERS.GET_USER(id);

        TestLogger.request('GET', url);

        const response = await this.request.get(url, {
            headers: this.getHeaders()
        });

        await this.logResponse('GET', url, response);

        return response;
    }

    // POST USER
    async createUser(userData: userData): Promise<APIResponse> {

        await this.login();

        const url = API_ROUTES.USERS.CREATE_USER;

        TestLogger.request('POST', url, userData);

        const response = await this.request.post(url, {
            headers: this.getHeaders(),
            data: userData
        });

        await this.logResponse('POST', url, response);

        return response;
    }
}
