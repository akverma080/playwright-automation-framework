import { Page } from '@playwright/test';
import { config } from '../config/config';
import { API_ROUTES } from '../config/routes';

export class BasePage {

  constructor(protected page: Page) {}

  async navigateToLogin(): Promise<void> {
    await this.page.goto(`${config.baseUrl}${API_ROUTES.AUTH.LOGIN}`);
  }

  
}