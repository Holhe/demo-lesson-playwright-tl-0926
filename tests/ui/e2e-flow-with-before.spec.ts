import { test, expect } from '@playwright/test'
import { LoginPage } from '../../pom/pages/LoginPage'
import { OrderPage } from '../../pom/pages/OrderPage'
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
