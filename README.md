# Payment Log Reporter

A Node.js CLI tool that parses payment processing logs and generates structured markdown reports with breakdowns by status, country, currency, campaign, hour, payment processor, and payment method.

## How to run locally
1. ### Install Dependencies
```sh
   npm install
   ```

2. ### Run Program (also sets filePath)
```sh
   npm start payments-data.log
   ```
   - "*payments-data.log*" would be replaced with whatever other log file you want the program to run against.
   - Running the program will generate *(fileNameOfLog.log)*-*(UTC TIME)* in the "reports" folder that will be created in the root directory of the project.

### Multiple files supported:
```sh
npm start file1.log file2.log file3.log
   ```

3. ### Run Test Cases
```sh
   npm test
   ```

## Architecture
Built bottom-up with four separated concerns:

- **parser.js** — parses raw log lines into clean objects
- **accumulator.js** — aggregates parsed data into running totals
- **report.js** — formats accumulated data into markdown
- **app.js** — orchestrates the pipeline via Node.js streams

Node.js readline streams are used for memory-efficient processing — memory usage stays constant regardless of file size.

## Known Limitations
- Parser expects consistent log formatting (single-quote delimited status field)
- No currency conversion — amounts reported in their original currency

## Potential Future Improvements
- Configurable output format (CSV, JSON)
- Currency conversion to a common total
- More comprehensive test coverage
- Richer report formatting