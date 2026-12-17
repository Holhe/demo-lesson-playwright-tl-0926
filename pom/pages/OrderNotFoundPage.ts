import { Locator, Page } from '@playwright/test'
import { AuthorizedPage } from './AuthorizedPage'

export class OrderNotFoundPage extends AuthorizedPage {
  readonly notFoundTitle: Locator

  constructor(page: Page) {
    super(page)
    this.notFoundTitle = page.getByTestId('orderNotFound-title')
  }
}
