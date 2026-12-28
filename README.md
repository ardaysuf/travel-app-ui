# Travel App UI

A React Native interface study for a travel app, built with reusable components and React Navigation. The content is static sample data.

## Screens

| Screen | Content |
| :-- | :-- |
| Welcome (`Page1_1`) | Splash-style page with a gradient background |
| Home (`Page1_2`) | Greeting, search bar, category filters and a scrollable list of places |
| Details (`Page1_3`) | Place photo, price, duration, weather, rating and description |

## Project structure

```
src/assets/       Icons and images
src/components/   Reusable components (FilterComp, OverviewComp, PlaceComp)
src/config/       Route names
src/routes/       Tab navigation
src/screens/      Screens
```

## Tech stack

React Native 0.76, React Navigation 7, JavaScript

## Getting started

Complete the [React Native environment setup](https://reactnative.dev/docs/environment-setup) first. You need Node.js 18 or newer.

```bash
npm install
npm start
```

Then, in a second terminal:

```bash
npm run android
```

## License

Released under the [MIT License](LICENSE). The license covers the code. The photos and icons belong to their respective owners.
