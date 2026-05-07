# Congressional voting records raw data

Run the downloader to fetch this year’s official congressional roll call XML into this directory:

```bash
npm run download:congress-votes
```

The script targets the 119th Congress, 2nd Session (calendar year 2026), discovers the latest available roll call for each chamber, and writes:

- `2026/house/*.xml` from the Office of the Clerk, U.S. House of Representatives.
- `2026/senate/*.xml` from the U.S. Senate Legislative Information System.
- `2026/manifest.json` with source URLs and downloaded file names.

Official index pages used for discovery:

- House: <https://clerk.house.gov/evs/2026/index.asp>
- Senate: <https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm>
