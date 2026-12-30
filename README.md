# YouTube Comment Deleter

A small browser-console script that deletes every comment you've ever posted on YouTube, one at a time, from your Google My Activity page.

YouTube has no "delete all comments" button. The only built-in way to wipe them all at once is to delete your entire YouTube channel, which also takes your videos, playlists, and history with it. This script keeps your channel and just clears the comments.

## Why this approach

- **Nothing to install.** It runs in your browser's built-in developer console. No extensions, no packages, no apps.
- **No third-party access.** Bulk-delete tools and extensions need permission to get into your Google account. This script runs on your own logged-in page and nothing leaves your browser.
- **Readable.** It's under 50 lines and commented, so you can see exactly what it does before you run it.

## How it works

Google's My Activity page lists your YouTube comments, and each one has an **X** button that deletes it. The script:

1. Finds the next X button on the page.
2. Clicks it and waits 1.5 seconds, so Google doesn't throttle or ignore the requests.
3. Repeats until no X buttons are left.
4. Scrolls to the bottom when it runs out, because older comments only load as you scroll. It checks three times before deciding you're done.

Each button it clicks gets marked, so if a delete fails, the script moves on instead of clicking the same button forever.

## Usage

1. **Open your comment history.** On a computer, go to [myactivity.google.com/page?page=youtube_comments](https://myactivity.google.com/page?page=youtube_comments) and sign in. You'll see a list of your YouTube comments, newest first, each with an X on the right.
2. **Open the developer console.** Press **F12**. A panel opens on the side or bottom of the window. Click the **Console** tab at the top of that panel.
3. **Allow pasting.** Chrome, Brave, and Edge block pasting into the console the first time and show a warning. Type `allow pasting` and press **Enter**.
4. **Run the script.** Copy everything in [`delete-youtube-comments.js`](delete-youtube-comments.js), paste it into the console, and press **Enter**.
5. **Let it run.** Comments disappear from the list one by one, and the console logs a running count. Keep the tab open and in front while it works.
6. **Check the results.** When the console says `Finished`, refresh the page. If any comments are left, run the script again.

**To stop it partway,** refresh the page.

## Settings

Two values at the top of the script can be changed:

| Setting | Default | What it does |
|---|---|---|
| `delayBetweenDeletesMs` | `1500` | Milliseconds to wait between deletes. Raise it if deletes start failing. |
| `maxEmptyChecks` | `3` | How many times to scroll and look for more comments before stopping. Raise it on a slow connection. |

## Troubleshooting

**It says `Finished. Deleted 0 comments` but comments are still showing.**
The script finds the X buttons by their label, which starts with `Delete activity item`. If Google renames that label, the script can't find them. Right-click an X button, choose **Inspect**, and check its `aria-label` value. Update the selector in the script to match.

**It stops before everything is gone.**
Older comments may be loading slowly. Refresh the page and run it again, or raise `maxEmptyChecks`.

**Some comments come back after a refresh.**
A delete can occasionally fail on Google's side. Run the script again to catch them.

## Notes

- Deleting comments is **permanent**. Replies other people left on your comments are removed along with them.
- This only removes comments **you** posted. It doesn't touch comments others left on your own videos.
- This script works with Google's page as it exists today. If Google changes the page layout, the script may need updating.

## Disclaimer

Use at your own risk. This project isn't affiliated with or endorsed by Google or YouTube.
