# Brief: capture reference photographs of former ballparks

You start with no context. This file and the short task text (your list of former ballparks) are the complete instruction.

## Goal

For each former ballpark in your list, save 8 to 12 photographs and diagrams from Wikimedia Commons, so that a modeling worker can build the park as it was. The parks are demolished (except the Astrodome), so the photographs are historical. You do not model anything.

## Tools

- The built-in browser. Load its tools with ToolSearch, query `select:mcp__remote-devices__Claude_Browser__browser_batch,mcp__remote-devices__Claude_Browser__tabs_create,mcp__remote-devices__Claude_Browser__tabs_close,mcp__remote-devices__Claude_Browser__get_page_text,mcp__remote-devices__Claude_Browser__javascript_tool,mcp__remote-devices__Claude_Browser__request_access`.
- Other workers use the same browser at the same time. Call `tabs_create` one time and keep the returned `tabId`. Put that `tabId` in the input of EVERY browser action. Never act on another tab. At the end, close your own tab.
- The shell cannot reach the web. Only the browser can.

## Steps for each park

1. Open the Commons category (for example `https://commons.wikimedia.org/wiki/Category:Ebbets_Field`) and its subcategories. List file names with `get_page_text` or `javascript_tool` (the `title` of links that start with `File:`).
2. Pick 8 to 12 images. Prefer the park in its final configuration (the last years it was used by a major-league team), but take the best images you can find. Cover, where possible:
   1. An aerial photograph (the whole park and the streets around it). Two if possible, from different directions.
   2. The main facade or main entrance.
   3. Another exterior side.
   4. Inside, a wide view from behind home plate.
   5. Inside, a view toward home plate from the outfield.
   6. The outfield wall and the scoreboard.
   7. The roof or the upper deck from inside (columns, roof structure, light towers).
   8. A ballpark diagram or a plan, if Commons has one that is free to use.
   Do not take photographs of people as the subject.
3. For each image, navigate your tab to `https://commons.wikimedia.org/wiki/Special:FilePath/<File_name>?width=1024` and take a full screenshot (`computer`, action `screenshot`, no `scale`). Use one `browser_batch` call for several images.
4. Each screenshot result has a line `[Image source: /tmp/claude-tool-results/.../<name>.jpg]`. Copy THAT exact file to `/home/claude/refs/<ID>/photoN_<short_description>.jpg` (make the folder; the ID is given in your list, for example `H-ebbets-field`). Number from 1.
5. Write `/home/claude/refs/<ID>/PHOTOS.md`: one line for each image with the file name, what it shows (view direction, which side), the year if known, and the Commons file name.
6. Write `/home/claude/refs/<ID>/PHOTOS_READY` with one line: `ok <count>`. Do the parks in the order of your list.

## Errors

- If the browser pane is not allowed to use commons.wikimedia.org or upload.wikimedia.org, call `request_access` with that site URL and scope `site`, wait for the answer, and retry.
- If a screenshot fails with "Policy check temporarily unavailable", wait 30 seconds (`sleep 30` in the shell) and retry, up to 5 times.
- If the browser stops working (connection errors two times in a row), write PHOTOS_READY with `none` for the parks not done, and stop.

## Final reply (fixed format)

```
DONE: <ID count, ...>
PARTIAL: <IDs with fewer than 6 images, and why>
FAILED: <IDs with no images, and why>
```
