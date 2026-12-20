import { Locator, Page } from '@playwright/test'
import { AuthorizedPage } from './AuthorizedPage'

export class ServerErrorPage extends AuthorizedPage {
  readonly serverErrorTitle: Locator

  constructor(page: Page) {
    super(page)
    this.serverErrorTitle = page.getByTestId('serverError-title')
  }
}
