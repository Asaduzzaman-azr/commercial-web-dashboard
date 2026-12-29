# Responsive Commercial Intelligence Dashboard

**Portfolio case 01 | Asaduzzaman | Fictional data**

Business question: where are sales and target gaps, inventory risks, returns and field-execution issues concentrated, and can decision-makers explore them on desktop or mobile?

![Desktop and mobile dashboard](preview.jpg)

## Solution
A self-contained HTML/CSS/JavaScript analytics application with six navigation views: overview, sales performance, inventory, returns & quality, field execution, and data/methodology. It includes date, region, channel, category and product filters; chart interactions, sortable tables, current-period stock snapshots and CSV export.

## Run
Open `index.html` in a modern browser. The HTML bundles the deterministic demo model and licensed Inter font, and does not require an account, server or internet. Run `node test_model.js` to test the model separately (Node.js).

## Sample data and validation
The exact V2 model used in the recorded desktop/mobile walkthrough generates **1,440 commercial records** (12 months × 4 regions × 3 channels × 10 products) plus **144 field summary records**. It uses a seeded generator rather than transactions from a live business.

The test checks dimensions, filtering and return breakdown reconciliation. The data/methodology tab provides further live checks. Targets and returns are simulated; no claim is made about a real client's results.

Public walkthrough: [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7543017728102780928/).

Inter font license is retained inside the HTML. No general redistribution license is granted for this project by this README.
