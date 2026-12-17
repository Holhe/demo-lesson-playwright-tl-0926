import { Locator, Page } from '@playwright/test'
import { AuthorizedPage } from './AuthorizedPage'

export class OrderFoundPage extends AuthorizedPage {
  readonly customerName: Locator
  readonly customerPhone: Locator
  readonly comment: Locator

  constructor(page: Page) {
    super(page)
    this.customerName = page.getByTestId('customerName-value')
    this.customerPhone = page.getByTestId('customerPhone-value')
    this.comment = page.getByTestId('comment-value')
  }
}
