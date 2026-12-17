import { Locator, Page } from '@playwright/test'
import { SERVICE_URL } from '../../config/env-data'
import { Button } from '../atoms/Button'
import { BasePage } from './BasePage'

export class LoginPage extends BasePage {
  readonly url: string = SERVICE_URL
  readonly signInButton: Button
  readonly usernameField: Locator
  readonly passwordField: Locator
  readonly authorizationErrorPopup: Locator
  // add more locators here

  constructor(page: Page) {
    super(page)
    this.signInButton = new Button(page, 'signIn-button') // page.getByTestId('signIn-button')
    this.usernameField = page.getByTestId('username-input')
    this.passwordField = page.getByTestId('password-input')
    this.authorizationErrorPopup = page.getByTestId('authorizationError-popup')
    // continue with the rest of the implementation below
  }

  async open() {
    await this.page.goto(this.url)
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.usernameField.fill(username)
    await this.passwordField.fill(password)
    await this.signInButton.click()
  }

  // continue with the rest of the implementation below
}
