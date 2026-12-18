import { test as base } from '@playwright/test'
import { USERNAME, PASSWORD, BASE_API, loginPath, orderPath } from '../config/env-data'
import { LoginPage } from '../pom/pages/LoginPage'
import { OrderPage } from '../pom/pages/OrderPage'

type Fixtures = {
  auth: { jwt: string }
  orderPage: OrderPage
  orderId: number
  deliveredOrderPage: OrderPage
}

export const test = base.extend<Fixtures>({
  // Precondition: authorization via API
  auth: async ({ request }, use) => {
    const response = await request.post(`${BASE_API}${loginPath}`, {
      data: {
        username: USERNAME,
        password: PASSWORD,
      },
    })
    const jwt = await response.text()

    await use({ jwt })
  },

  // Order creation page opened by an authorized user (jwt in local storage)
  orderPage: async ({ page, auth }, use) => {
    await page.addInitScript((jwt) => {
      localStorage.setItem('jwt', jwt)
    }, auth.jwt)

    await new LoginPage(page).open()
    await use(new OrderPage(page))
  },

  // Order created on backend before the test
  orderId: async ({ auth, request }, use) => {
    const response = await request.post(`${BASE_API}${orderPath}`, {
      data: {
        status: 'OPEN',
        customerName: 'Fixture User',
        customerPhone: '12345678',
        comment: 'fixture comment',
      },
      headers: {
        Authorization: `Bearer ${auth.jwt}`,
      },
    })
    const responseData = await response.json()

    await use(responseData.id)
  },

  // Main page opened by an authorized user, order details mocked with status DELIVERED
  deliveredOrderPage: async ({ page, auth }, use) => {
    await page.addInitScript((jwt) => {
      localStorage.setItem('jwt', jwt)
    }, auth.jwt)

    await page.route(`${BASE_API}${orderPath}/*`, async (route) => {
      await route.fulfill({
        status: 200,
        json: {
          id: 1,
          status: 'DELIVERED',
          customerName: 'Mock User',
          customerPhone: '12345678',
          comment: 'mock comment',
        },
      })
    })

    await new LoginPage(page).open()
    await use(new OrderPage(page))
  },
})

export { expect } from '@playwright/test'
