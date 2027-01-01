# Putting Echo Tavern on TestFlight

No Mac needed: GitHub builds, signs and uploads the app.

## One-time setup

1. **Bundle ID**: at <https://developer.apple.com/account/resources/identifiers/list>
   register an explicit App ID, `com.meganho.echotavern`. No extra capabilities.
2. **App record**: in <https://appstoreconnect.apple.com> go to Apps, **+**, New App.
   Platform iOS, bundle ID `com.meganho.echotavern`, any unique SKU such as
   `echo-tavern-001`. If the name "Echo Tavern" is taken, any variation works.
3. **GitHub secrets**: in this repo, Settings > Secrets and variables > Actions,
   add the same four secrets the pickleball repo uses. The values are the same
   because they belong to the Apple account, not the app. GitHub never shows a
   saved secret again, so take them from the original source:

   | Secret | Where it comes from |
   | --- | --- |
   | `APPLE_TEAM_ID` | developer.apple.com > Membership details |
   | `ASC_API_ISSUER_ID` | App Store Connect > Users and Access > Integrations |
   | `ASC_API_KEY_ID` | same page, next to the key |
   | `ASC_API_KEY_P8` | base64 of the `AuthKey_XXXX.p8` file |

   If the `.p8` file is gone, create a new **team key with the Admin role** on
   that page; it can be downloaded once. To base64 it in Windows PowerShell:

   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("AuthKey_XXXX.p8")) | Set-Clipboard
   ```

   Never paste these values into a chat, issue or commit.

## Each release

Actions tab > **TestFlight** > Run workflow (available once the workflow is on
`main`), or push a tag such as `testflight-1`. The build number is the run number.

When Apple finishes processing, open the TestFlight tab and add testers:

- **Internal** (people on your App Store Connect team): available straight away.
- **External** (anyone, by email or public link): the first build needs a short
  Beta App Review.

## What to test on real phones

- [ ] Microphone prompt appears, and the tone reacts to your voice
- [ ] Denying the microphone switches to manual picking
- [ ] Sound plays, and still plays after the microphone starts
- [ ] Two phones on the same Wi-Fi can join one room
- [ ] One phone on Wi-Fi and one on mobile data can join one room
- [ ] An iPhone and a browser player can join one room
- [ ] A player who switches apps for a minute can tap to reconnect and keep their score
- [ ] The screen stays on while waiting for a turn

Known limit: the host's phone runs the room. If the host closes the app or
switches away for long, the game ends for everyone.
