# A pull request, reviewed by azet

This small project shows what [azet](https://azet.io/products/harness-code) writes when it reviews a pull request on GitHub Actions.

Open [pull request 1](https://github.com/azet-llc/azet-review-example/pull/1). The change has faults in it on purpose. The review below it is what azet wrote, word for word.

To have the same in your repository, copy [`.github/workflows/azet-review.yml`](.github/workflows/azet-review.yml) and add your key as the secret `AZET_API_KEY`. The [guide](https://azet.io/products/harness-code#auto) says where to get one.

## The project

- `fare(miles, hour)` in `src/fare.js`: the price of a taxi ride in cents, higher at night
- `npm test` runs the tests
