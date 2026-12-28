Understand Your Reports. Build: python3 -I _dev/tools/build_reports.py <site>     Check: node _dev/work/reports/check.js <site>
1-, 2-, 3-*.txt  the 40 tests. Every text is: English || Hindi || Gujarati.
  @group id name     R red-flag list (same number of items, split by ;)     S key text shared by the tests of the group
  @test id     N name  W what it shows  B key text for one result band  T what helps  O good to know (also shown above the entry box)
  The keys are the ones returned by js/reports-rules.js. check.js lists a key without text, or a text that is never shown.
ui.txt  all other wording.     sources.txt  source list on the page.     to-check.md  medical points for the owner.
Saved results (localStorage ur-list) keep the test id, the unit's position and the answer's position:
never rename a test id or reorder units and answers; add new ones at the end.
