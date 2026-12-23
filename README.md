# 132 - API Tail Lab

> Compute nearest-rank latency percentiles across the last 30 requests.

**Author:** Girish Vuyyuru | **License:** MIT | **Type:** local browser prototype

## Business problem

Service owners need to see tail latency, not only a typical response time, when deciding whether to investigate an API regression.

## Solution

API Tail Lab calculates median, P90, and P95 over a rolling request window and makes a slow-request stress case easy to reproduce.

## Technology stack

- HTML and CSS for the dashboard and responsive layout
- Vanilla JavaScript for input handling, state, and calculations
- SVG for the live event-history chart
- Node.js for the calculation and simulated-DOM checks

## Architecture

The browser UI and event handlers live in index.html. The deterministic scoring routine is kept in engine.js so it can be checked independently and reused by the page. Manual entries, the bundled CSV, and synthetic replay pass through the same scoring path. The page keeps session data in memory, updates metric cards, SVG, and event history, and exports the current log as CSV. No network service is required.

## Model and interpretation

Percentiles use the nearest-rank method over the latest 30 requests. This is an analysis aid for supplied readings, not an endpoint monitor.

Inputs: latency ms.
Displayed metrics: Median ms, P90 ms, P95 ms.
Illustrative review threshold: P95 above 500 ms.

## Installation and use

1. Download or clone this repository.
2. Open index.html in Microsoft Edge (or another modern browser). There is no package installation or build step.
3. Try the manual example after Reset: 180.
4. Import sample.csv to replace the current session, or use Start replay to watch synthetic events arrive.
5. Use Stress test to reproduce an alert: 970. Suggested follow-up: Trace slow requests.

The CSV importer expects the header in sample.csv and plain numeric rows. Import replaces the current session. Export includes the event inputs and calculated metrics.

## Screenshots

### Overview

![Dashboard overview](overview.png)

### Stress scenario alert

![Dashboard stress alert](alert.png)

## Tests

Requires Node.js 18 or newer. From this project directory, run:

    node test.js
    node check.cjs

The first command checks scoring behavior and edge cases. The second exercises the page controller with a simulated DOM.

## Limitations

- Sample and replay readings are synthetic; no live feeds, accounts, or external services are connected.
- Thresholds and model assumptions are illustrative and should be validated against domain requirements before operational use.
- The dashboard is an analytical prototype, not an automated decision or production monitoring system.

## Author and license

Created by Girish Vuyyuru. Distributed under the MIT License; see LICENSE.
