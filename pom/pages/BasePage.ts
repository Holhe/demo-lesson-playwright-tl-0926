import { Locator, Page } from '@playwright/test'
import { Button } from '../atoms/Button'

export class BasePage {
  readonly page: Page
  readonly languageEnButton: Button
  readonly languageRuButton: Button
  readonly languageEtButton: Button
  readonly privacyPolicyLink: Locator
  readonly cookiePolicyLink: Locator
  readonly termsOfServiceLink: Locator

  constructor(page: Page) {
    this.page = page
    this.languageEnButton = new Button(page, 'language-en')
    this.languageRuButton = new Button(page, 'language-ru')
    this.languageEtButton = new Button(page, 'language-et')
    this.privacyPolicyLink = page.getByTestId('privacy-policy')
    this.cookiePolicyLink = page.getByTestId('cookie-policy')
    this.termsOfServiceLink = page.getByTestId('terms-of-service')
  }
}
