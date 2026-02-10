import { test, expect } from './baseTest';

test('E2E Test - Add iPhone X to Cart', async ({ loginPage, homePage, checkoutPage }) => {
  // Step 1: Navigate to the login page and log in
  await loginPage.navigateToLoginPage();
  await loginPage.login('rahulshettyacademy', 'Learning@830$3mK2');

  // Step 2: Search for iPhone X product and add to cart
  await homePage.searchAndAddProduct('iphone X');

  // Step 3: Go to the cart
  await homePage.goToCart();

  // Step 4: Verify the product is in the cart
  await checkoutPage.verifyProductInCart('iphone X');

  console.log('Test Passed: iPhone X successfully added to the cart.');
});