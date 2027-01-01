# A pull request, reviewed by azet

This small project shows what [azet](https://azet.io/products/harness-code) writes when it reviews a pull request on GitHub Actions.

Open [pull request 1](https://github.com/azet-llc/azet-review-example/pull/1). Three faults are planted in it: the airport fee is never charged, it is in the wrong unit, and the shares of a ride do not add up. The comments below it are what azet wrote, word for word. The first run found two of the three. A later run found the third, put right a number in the first comment, and left out what was said already.

To have the same in your repository, copy [`.github/workflows/azet-review.yml`](.github/workflows/azet-review.yml) and add your key as the secret `AZET_API_KEY`. The [guide](https://azet.io/products/harness-code#auto) says where to get one. The workflow runs [azet-action](https://github.com/azet-llc/azet-action), which does other jobs too when you write one into `prompt`.

## The project

- `fare(miles, hour)` in `src/fare.js`: the price of a taxi ride in cents, higher at night
- `npm test` runs the tests
