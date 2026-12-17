import { Locator, Page } from '@playwright/test'
import { Button } from '../atoms/Button'
import { Input } from '../atoms/Input'

export class OrderPage {
  readonly page: Page
  readonly statusButton: Button
  readonly logoutButton: Button
  readonly usernameField: Input
  readonly phoneField: Input
  readonly commentField: Input
  readonly createOrderButton: Button
  readonly usernameError: Locator
  readonly phoneError: Locator
  readonly orderCreatedPopup: Locator

  constructor(page: Page) {
    this.page = page
    this.statusButton = new Button(page, 'openStatusPopup-button')//page.getByTestId('openStatusPopup-button')
    this.logoutButton = new Button(page, 'logout-button')
    this.usernameField = new Input(page, 'username-input')
    this.phoneField = new Input(page, 'phone-input')
    this.commentField = new Input(page, 'comment-input')
    this.createOrderButton = new Button(page, 'createOrder-button')
    this.usernameError = page.getByTestId('username-input-error')
    this.phoneError = page.getByTestId('phone-input-error')
    this.orderCreatedPopup = page.getByTestId('orderSuccessfullyCreated-popup')
  }

  async createOrder(name: string, phone: string, comment: string): Promise<void> {
    await this.usernameField.fill(name)
    await this.phoneField.fill(phone)
    await this.commentField.fill(comment)
    await this.createOrderButton.click()
  }
}
