import { expect, test, Page } from '@playwright/test'
import { faker } from '@faker-js/faker/locale/en'
import { BASE_API, loginPath, orderPath } from '../../config/env-data'
import { LoginPage } from '../../pom/pages/LoginPage'
import { OrderPage } from '../../pom/pages/OrderPage'
import { OrderFoundPage } from '../../pom/pages/OrderFoundPage'
import { OrderNotFoundPage } from '../../pom/pages/OrderNotFoundPage'
import { ServerErrorPage } from '../../pom/pages/ServerErrorPage'

// Fake token: the frontend only stores it, the backend is mocked
const fakeJwt = 'fake-jwt-token'

const openOrder = {
  id: 1001,
  status: 'OPEN',
  courierId: null,
  customerName: 'Mock User',
  customerPhone: '12345678',
  comment: 'mock comment',
}

async function signInWithMockedAuth(page: Page): Promise<OrderPage> {
  await page.route(`${BASE_API}${loginPath}`, async (route) => {
    await route.fulfill({ status: 200, body: fakeJwt })
  })
  const loginPage = new LoginPage(page)
  await loginPage.open()
  await loginPage.signIn(faker.lorem.word(10), faker.lorem.word(10))
  const orderPage = new OrderPage(page)
  // The login form and the order form share data-name="username-input".
  // Wait until the order form is rendered, otherwise the next fill() can
  // hit the login field that is still on the page.
  await orderPage.createOrderButton.checkVisible()
  return orderPage
}

async function mockGetOrder(page: Page, status: number, body: string): Promise<void> {
  await page.route(`${BASE_API}${orderPath}/*`, async (route) => {
    await route.fulfill({ status, contentType: 'application/json', body })
  })
}

test('TL-22-1 mocked signIn test', async ({ page }) => {
  const orderPage = await signInWithMockedAuth(page)
  await orderPage.statusButton.checkVisible()
  await orderPage.createOrderButton.checkVisible()
})

test('TL-22-2 mocked create order test', async ({ page }) => {
  const orderPage = await signInWithMockedAuth(page)
  await page.route(`${BASE_API}${orderPath}`, async (route) => {
    if (route.request().method() === 'POST') {
      await route.fulfill({ status: 200, json: openOrder })
    } else {
      await route.continue()
    }
  })

  await orderPage.createOrder('Mock User', '12345678', 'mock comment')
  await expect(orderPage.trackingCodeText).toContainText(String(openOrder.id))
})

test('TL-22-3 mocked find order with status OPEN', async ({ page }) => {
  const orderPage = await signInWithMockedAuth(page)
  await mockGetOrder(page, 200, JSON.stringify(openOrder))
  const orderFoundPage = new OrderFoundPage(page)

  await orderPage.searchOrder(openOrder.id)
  await expect(orderFoundPage.customerName).toHaveText(openOrder.customerName)
  await expect(page.getByTestId('status-OPEN-active')).toBeVisible()
})

test('TL-22-4 mocked order not found', async ({ page }) => {
  const orderPage = await signInWithMockedAuth(page)
  // the backend answers with an empty body when the order does not exist
  await mockGetOrder(page, 200, '')
  const orderNotFoundPage = new OrderNotFoundPage(page)

  await orderPage.searchOrder(openOrder.id)
  await expect(orderNotFoundPage.notFoundTitle).toBeVisible()
})

test('TL-22-5 mocked server error 500 on order search', async ({ page }) => {
  const orderPage = await signInWithMockedAuth(page)
  await mockGetOrder(page, 500, '')
  const serverErrorPage = new ServerErrorPage(page)

  await orderPage.searchOrder(openOrder.id)
  await expect(serverErrorPage.serverErrorTitle).toBeVisible()
})

test('TL-22-6 mocked find order with status DELIVERED', async ({ page }) => {
  const deliveredOrder = { ...openOrder, status: 'DELIVERED', courierId: 7 }
  const orderPage = await signInWithMockedAuth(page)
  await mockGetOrder(page, 200, JSON.stringify(deliveredOrder))
  const orderFoundPage = new OrderFoundPage(page)

  await orderPage.searchOrder(deliveredOrder.id)
  await expect(orderFoundPage.customerName).toHaveText(deliveredOrder.customerName)
  await expect(page.getByTestId('status-DELIVERED-active')).toBeVisible()
})
