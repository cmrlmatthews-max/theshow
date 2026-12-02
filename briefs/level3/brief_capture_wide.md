# Brief: capture wide satellite mosaics around ballparks

You start with no context. This file and the short task text (your list of IDs) are the complete instruction.

## Goal

For each ID in your list, save 9 satellite tiles (a 3 x 3 grid, about 1,200 m x 900 m of ground around the ballpark) and join them into one wide mosaic. Modeling workers use it to model the streets and buildings around the park. You do not model anything.

## Tools

- `/home/claude/lvl3/tiles_wide.json`: for each ID, `name` and `tiles` (9 URLs in order: top row left to right, then the middle row, then the bottom row). Print them with one `python3 -c` command.
- The built-in browser. Load its tools with ToolSearch, query `select:mcp__remote-devices__Claude_Browser__browser_batch,mcp__remote-devices__Claude_Browser__tabs_create,mcp__remote-devices__Claude_Browser__tabs_close,mcp__remote-devices__Claude_Browser__request_access`.
- Other workers use the same browser at the same time. Call `tabs_create` one time at the start and keep the returned `tabId`. Put that `tabId` in the input of EVERY browser action. Never act on another tab. At the end, close your own tab with `tabs_close`.
- The shell cannot reach the web. Only the browser can.

## Steps for each ID

1. Call `browser_batch` with 18 actions: for each of the 9 URLs in order, `navigate` then `computer` with action `screenshot` (no `scale`). Example items: `{"name":"navigate","input":{"url":"<URL>","tabId":"<yours>"}}`, `{"name":"computer","input":{"action":"screenshot","tabId":"<yours>"}}`.
2. Each screenshot result has a line `[Image source: /tmp/claude-tool-results/.../<name>.jpg]`. Run `python3 /home/claude/lvl3/grab_wide.py <ID> <path1> ... <path9>` with the 9 exact paths in tile order. It joins them into `/home/claude/refs/<ID>/wide.png` and writes `READY_WIDE`.
3. Look at the 9 screenshots: each must show satellite imagery inside a dark border. If a tile shows an error page or is blank, repeat only the batch for that park one time.

## Errors

- If a navigate says the browser pane is not allowed to use services.arcgisonline.com, call `request_access` with `https://services.arcgisonline.com` and scope `site`, wait for the answer, and retry.
- If a screenshot fails with "Policy check temporarily unavailable", wait 30 seconds (`sleep 30` in the shell) and retry, up to 5 times.
- If the browser stops working (connection errors two times in a row, or no tab can be created), stop and report which IDs are done.

## Final reply (fixed format)

```
DONE: <IDs>
FAILED: <IDs and why>
```
