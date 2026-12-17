module.exports = {
  users: {
    standard: {
      username: process.env.SAUCE_USER || 'standard_user',
      password: process.env.SAUCE_PASSWORD || 'secret_sauce',
    },
    lockedOut: {
      username: 'locked_out_user',
      password: process.env.SAUCE_PASSWORD || 'secret_sauce',
    },
  },
  checkoutCustomer: {
    firstName: 'Anjalee',
    lastName: 'QA',
    postalCode: '560001',
  },
  products: {
    backpack: 'sauce-labs-backpack',
    bikeLight: 'sauce-labs-bike-light',
  },
  api: {
    baseUrl: 'https://jsonplaceholder.typicode.com',
  },
};
