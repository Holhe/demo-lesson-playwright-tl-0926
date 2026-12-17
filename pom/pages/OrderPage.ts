import { Locator, Page } from '@playwright/test'
import { AuthorizedPage } from './AuthorizedPage'
import { Button } from '../atoms/Button'
import { Input } from '../atoms/Input'

export class OrderPage extends AuthorizedPage {
  readonly usernameField: Input
  readonly phoneField: Input
  readonly commentField: Input
  readonly createOrderButton: Button
  readonly usernameError: Locator
  readonly phoneError: Locator
  readonly orderCreatedPopup: Locator
  readonly trackingCodeText: Locator
  readonly closePopupButton: Button

  constructor(page: Page) {
    super(page)
    this.usernameField = new Input(page, 'username-input')
    this.phoneField = new Input(page, 'phone-input')
    this.commentField = new Input(page, 'comment-input')
    this.createOrderButton = new Button(page, 'createOrder-button')
    this.usernameError = page.getByTestId('username-input-error')
    this.phoneError = page.getByTestId('phone-input-error')
    this.orderCreatedPopup = page.getByTestId('orderSuccessfullyCreated-popup')
    this.trackingCodeText = this.orderCreatedPopup.locator('span.notification-popup__text')
    this.closePopupButton = new Button(page, 'orderSuccessfullyCreated-popup-ok-button')
  }

  async createOrder(name: string, phone: string, comment: string): Promise<void> {
    await this.usernameField.fill(name)
    await this.phoneField.fill(phone)
    await this.commentField.fill(comment)
    await this.createOrderButton.click()
  }

  async getOrderId(): Promise<number> {
    const text = await this.trackingCodeText.innerText()
    return Number(text.split(':')[1].trim())
  }
}
