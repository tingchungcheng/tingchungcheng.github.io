<!--
  CASE STUDY: Go Daikin app (2023 - 2026)
  This file is rendered inside the case study modal on the Work section.
  Carousel images: drop them into the folder with the same name (sorted by filename, e.g. 01-home.png).
  Drop your docs / rough notes / links below the line at the bottom (or send them to Claude),
  and they'll be turned into the summary above. Anything inside HTML comments is not shown.
-->

> Daikin Malaysia's smart AC app for iOS and Android: 500K+ installs, ~19K daily users.

## Overview

Production app for controlling Daikin air conditioners across Malaysia, the Philippines, Indonesia and Singapore. Built alongside its sister app, MY Acson.

## My role

- Mobile engineer on a multi-repo React Native + Redux codebase
- Release owner for 40+ iOS/Android releases (v2.2.48 → v2.2.92, Mar 2025 – Jun 2026)

## What I built

- **IoT control:** remote, appsync GraphQL timers, AI Mode, Bluetooth pairing, Wi-Fi modules over MQTT
- **New hardware:** core support for 4-star (2024) and 5-star (2025–2026) AC models
- **Auth:** SSO login, session validation, JWT refresh
- **UX:** tablet/foldable layouts, QR scanning, widgets, smart-speaker linking
- **Regional:** localisation and features for Indo, Malay and English

## Tech stack

React Native, Redux, MQTT, Firebase, AWS (Lambda, API Gateway, DynamoDB, S3, Cognito and etc), Bitrise

## Outcome

- Regular releases shipped to App Store, Google Play and Huawei AppGallery
- Ready for each new generation of Daikin hardware

## What I learned

- Reliable CI/CD and release discipline directly shape user experience
- Authentication needs ongoing hardening, not a one-off build

<!-- ===== SOURCE NOTES (not rendered) =====

production iOS and Android apps at Daikin Malaysia, including GO Daikin (500K+ installs, ~19K daily active users across Malaysia, the Philippines, Indonesia and Singapore) and MY Acson.

Built features for the GO Daikin and MY Acson iOS/Android apps in React Native + Redux across a multi-repo codebase.
Shipped SSO with in-app browser, tablet/foldable support, dark mode, app translation key, QR scanning, home screen widgets and smart-speaker linking.
Built IoT control features (remote, timers, AI Mode), Bluetooth pairing and WiFi module integration over MQTT.
Delivered core app functionality for Daikin 4-star (2024) and 5-star (2025–2026) AC models.
Hardened authentication with SSO integration, session validation and JWT token refresh.
Managed 40+ iOS/Android releases (v2.2.48–v2.2.92, Mar 2025–Jun 2026) via Bitrise CI/CD, App Store Connect, Google Play Console and Huawei AppGallery.
Delivered localized features and support for Daikin affiliates in Thailand, Indonesia and the Philippines; integrated Firebase and AWS micro-services (Lambda, API Gateway, DynamoDB, S3, Cognito, Bedrock).

-->
