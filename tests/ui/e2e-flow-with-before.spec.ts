import { test, expect } from '@playwright/test'
import { LoginPage } from '../../pom/pages/LoginPage'
import { OrderPage } from '../../pom/pages/OrderPage'
import { OrderNotFoundPage } from '../../pom/pages/OrderNotFoundPage'
import { OrderFoundPage } from '../../pom/pages/OrderFoundPage'
import { faker } from '@faker-js/faker/locale/en'
import { PASSWORD, USERNAME } from '../../config/env-data'

let loginPage: LoginPage
let orderPage: OrderPage

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page)
  orderPage = new OrderPage(page)
  await loginPage.open()
})

test('signIn button disabled when incorrect data inserted', async ({}) => {
  await loginPage.usernameField.fill(faker.lorem.word(2))
  await loginPage.passwordField.fill(faker.lorem.word(7))
  await loginPage.signInButton.checkEnabled(false)
})

test('error message displayed when incorrect credentials used', async ({}) => {
  await loginPage.signIn(faker.internet.username(), faker.internet.password())
  await expect(loginPage.authorizationErrorPopup).toBeVisible()
})

test('login with correct credentials and verify order creation page', async ({}) => {
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.statusButton.checkVisible()
  await orderPage.usernameField.checkVisible()
  await orderPage.phoneField.checkVisible()
  await orderPage.commentField.checkVisible()
  await orderPage.createOrderButton.checkVisible()
})

test('login and create order', async ({}) => {
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.createOrder('Test User', faker.string.numeric(8), 'test comment')
  await expect(orderPage.orderCreatedPopup).toBeVisible()
})

test('login and check validation errors on order creation', async ({}) => {
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.usernameField.fill('a')
  await orderPage.phoneField.fill('123')
  await expect(orderPage.usernameError).toBeVisible()
  await expect(orderPage.phoneError).toBeVisible()
  await orderPage.createOrderButton.checkEnabled(false)
})

test('login and logout', async ({ page }) => {
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.logoutButton.click()
  await expect(page).toHaveURL(/signin/)
  await loginPage.signInButton.checkVisible()
})

test('footer elements are visible on login page', async ({}) => {
  await loginPage.languageEnButton.checkVisible()
  await loginPage.languageRuButton.checkVisible()
  await loginPage.languageEtButton.checkVisible()
  await expect(loginPage.privacyPolicyLink).toBeVisible()
  await expect(loginPage.cookiePolicyLink).toBeVisible()
  await expect(loginPage.termsOfServiceLink).toBeVisible()
})

test('footer elements are visible on order page', async ({}) => {
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.createOrderButton.checkVisible()
  await orderPage.languageEnButton.checkVisible()
  await orderPage.languageRuButton.checkVisible()
  await orderPage.languageEtButton.checkVisible()
  await expect(orderPage.privacyPolicyLink).toBeVisible()
  await expect(orderPage.cookiePolicyLink).toBeVisible()
  await expect(orderPage.termsOfServiceLink).toBeVisible()
})

test('login and search not existing order', async ({ page }) => {
  const orderNotFoundPage = new OrderNotFoundPage(page)
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.searchOrder(0)
  await expect(orderNotFoundPage.notFoundTitle).toBeVisible()
})

test('login, create order and find it by id', async ({ page }) => {
  const orderFoundPage = new OrderFoundPage(page)
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderPage.createOrder('Test User', faker.string.numeric(8), 'test comment')
  await expect(orderPage.trackingCodeText).toHaveText(/\d+/)
  const orderId = await orderPage.getOrderId()
  await orderPage.closePopupButton.click()
  await orderPage.searchOrder(orderId)
  await expect(orderFoundPage.customerName).toHaveText('Test User')
  await expect(orderFoundPage.comment).toHaveText('test comment')
})
