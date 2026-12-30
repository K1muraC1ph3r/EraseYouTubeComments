// Deletes your YouTube comments from Google My Activity by clicking each comment's X button.
(async () => {
  // Wait between clicks. Clicking too fast can get requests ignored or throttled by Google.
  const delayBetweenDeletesMs = 1500;

  // How many times in a row to look for more comments before deciding there are none left.
  // Older comments only load when you scroll down, so one empty check isn't proof you're done.
  const maxEmptyChecks = 3;

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  let deletedCount = 0;
  let emptyChecks = 0;

  while (emptyChecks < maxEmptyChecks) {
    // Each comment's X button has a label starting with "Delete activity item".
    // Buttons already clicked get marked, so a delete that fails won't be clicked forever.
    const deleteButton = document.querySelector(
      'button[aria-label^="Delete activity item"]:not([data-already-clicked])'
    );

    if (!deleteButton) {
      // No X buttons showing right now. Scroll to the bottom so the page loads older comments.
      window.scrollTo(0, document.body.scrollHeight);
      emptyChecks++;
      await sleep(3000);
      continue;
    }

    // Found one, so reset the empty counter and delete it.
    emptyChecks = 0;
    deleteButton.dataset.alreadyClicked = "true";
    deleteButton.click();
    deletedCount++;
    console.log(`Deleted ${deletedCount} comments so far`);
    await sleep(delayBetweenDeletesMs);
  }

  console.log(`Finished. Deleted ${deletedCount} comments. Refresh the page to check for any left.`);
})();
