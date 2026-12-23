# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

### Responsible gaming notices

The transaction service tracks completed losses per user starting when this
feature is enabled. It shows an English, dismissible warning on the third,
sixth, and each subsequent third consecutive loss; a win resets the streak.
The result is shown immediately; if a warning is due, it appears when the user
chooses Try Again. After dismissing it, the user remains on the result screen
and can choose Back to Home or Try Again. Existing transactions are not
backfilled.

The transaction Docker image installs the Copilot CLI. For a containerized
deployment, set `COPILOT_GITHUB_TOKEN` in the Compose environment using a
supported server identity. For a local VS Code launch, install the CLI on the
transaction service host and set the same variable there.
Optionally set `COPILOT_CLI_PATH` to the CLI executable and `COPILOT_MODEL`
(default `claude-haiku-4.5`; avoid `auto`, which can fail on the first prompt
with current Copilot CLI versions). `COPILOT_RUNTIME_HOME` can override the isolated runtime
directory, which otherwise lives under the service account's home directory.
The service requests a new generic message when Try Again is selected for a
transaction marked for a warning. It verifies ownership and the stored risk
decision before generating copy. The prompt describes a generic three-loss
scenario, without user identifiers or transaction details. Its Copilot session
has no tools or repository access.
The response is checked for its required fields, word limits, plain text, and
the permitted actions. These checks do not guarantee that generated wording
always follows every semantic safety instruction; review this limitation before
deployment. If Copilot is unavailable, unconfigured, or returns invalid output,
the service logs the issue and uses approved local copy. The client also shows
the standard notice if the message request fails;
the transaction response identifies its source as `APPROVED_LOCAL`. Keep the
token out of the frontend and source control. For deployments, check GitHub's
Copilot terms and configure token rotation for the chosen server identity.
The VS Code transaction-service launch configuration reads
`backend/configserver/.env`. For a personal fine-grained token, enable the
account's Copilot Requests permission; see GitHub's
[CLI authentication guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli#authenticating-with-a-personal-access-token).
For organization-managed servers, GitHub App installation tokens expire after
one hour; arrange token renewal before starting the service. The service reads
the token at startup, so a new token is picked up when the service restarts.

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
