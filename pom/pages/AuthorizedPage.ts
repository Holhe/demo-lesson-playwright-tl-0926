import { Page } from '@playwright/test'
import { BasePage } from './BasePage'
import { Button } from '../atoms/Button'
import { Input } from '../atoms/Input'

export class AuthorizedPage extends BasePage {
  readonly statusButton: Button
  readonly logoutButton: Button
  readonly searchOrderInput: Input
  readonly searchOrderButton: Button

  constructor(page: Page) {
    super(page)
    this.statusButton = new Button(page, 'openStatusPopup-button')
    this.logoutButton = new Button(page, 'logout-button')
    this.searchOrderInput = new Input(page, 'searchOrder-input')
    this.searchOrderButton = new Button(page, 'searchOrder-submitButton')
  }

  async searchOrder(orderId: number): Promise<void> {
    await this.statusButton.click()
    await this.searchOrderInput.fill(String(orderId))
    await this.searchOrderButton.click()
  }
}
