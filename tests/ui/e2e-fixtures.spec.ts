import { test, expect } from '../../fixtures/delivery.fixture'
import { OrderFoundPage } from '../../pom/pages/OrderFoundPage'
import { faker } from '@faker-js/faker/locale/en'

test('TL-23-1 authorized user opens order creation page', async ({ orderPage }) => {
  await orderPage.statusButton.checkVisible()
  await orderPage.usernameField.checkVisible()
  await orderPage.phoneField.checkVisible()
  await orderPage.commentField.checkVisible()
})

test('TL-23-2 authorized user creates order', async ({ orderPage }) => {
  await orderPage.createOrder('Test User', faker.string.numeric(8), 'test comment')
  await expect(orderPage.trackingCodeText).toHaveText(/\d+/)
})

test('TL-23-3 authorized user finds order created on backend', async ({
  orderPage,
  orderId,
  page,
}) => {
  const orderFoundPage = new OrderFoundPage(page)
  await orderPage.searchOrder(orderId)
  await expect(orderFoundPage.customerName).toHaveText('Fixture User')
  await expect(orderFoundPage.comment).toHaveText('fixture comment')
})

test('TL-23-4 authorized user sees order in mocked status DELIVERED', async ({
  deliveredOrderPage,
  page,
}) => {
  const orderFoundPage = new OrderFoundPage(page)
  await deliveredOrderPage.searchOrder(1)
  await expect(orderFoundPage.customerName).toHaveText('Mock User')
  await expect(page.getByTestId('status-DELIVERED-active')).toBeVisible()
})
