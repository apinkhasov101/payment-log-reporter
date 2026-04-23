// pass the file path of the args so that node dynamically knows what file to read
// const filePath = process.argv[2];

// to get all the filePaths
const filePaths = process.argv.slice(2)

// error handler if correct files aren't present
if (!filePaths[0]) {
  console.error("Please provide a file path. Type: npm start <filepath>");
  process.exit(1);
}

// import modules necessary to read log 1 line at a time
const fs = require('fs');
const readline = require('readline');
const path = require('node:path');

const { accumulateMetrics, createAccumulator } = require('./utils/accumulator')
const createReport = require('./utils/report');
const lineParser = require('./utils/parser');

// create output folder
const folderName = '../reports';
const folderPath = path.resolve(__dirname, folderName);

try {
  //console.log("TESTING 10", folderPath)
  if (!fs.existsSync(folderPath)) {
   // console.log("TESTING 011")
    fs.mkdirSync(folderPath);
  }
} catch (err) {
  console.error(err);
}


// clear state
const state = createAccumulator()

// initialize counter for # of files to complete report on
let counter = 0

// iterate and read all file logs in path
filePaths.forEach(file => {
  
  // read the actual file
  const fileStream = fs.createReadStream(file);
  
  fileStream.on('error', (err) => {
      if (err.code === 'ENOENT') {
          console.error(`✗ File not found: ${file}

ERROR CODE & MESSAGE >> ${err.message}
IN HUMAN >> Please check the file name and try again.`)
      } else {
          console.error(`✗ Error reading ${file}: ${err.message}`)
      }
  })
  
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity // tells readline to wait as long as necessary to find a line ending.
  });

   // silences readline's duplicate error event
  rl.on('error', () => {})

  // read the file line by line and apply the parser
  rl.on('line', (line) => {
      // line is a single raw log line string, apply parser on it to get relevant fields
      const newLine = lineParser(line)
      // if lineParser returns null, have safe guard
      if (!newLine) return
      // pass the object with totals to the objectBuilder func
      accumulateMetrics(state, newLine)
  })
  
  // after all lines are read, generate and save report
  rl.on('close', () => {

      // for consistent file naming regarding UTC time of print
      const timestamp = new Date().toUTCString().replace(/[ ,:]/g, "_")

      // for more dynamic output path labelling
      const outputPath = `${folderPath}/${path.basename(file)}-${timestamp}.md`

      // starts when all lines have been read
      const report = createReport(state.paymentStatuses, state.donationDetails, state.campaignStats, state.hourlyStats, state.payProcessorStats, state.payMethodStats)
      counter++
            
      // if statement to determine if counter has met the # of files in filePath to write the report
      if (filePaths.length === counter) {
        try {
      fs.writeFileSync(outputPath, report)
      console.log(`\\ * \\ * SUCCESS * / * /

* FILE NAME: ${outputPath}
* HAS BEEN PRINTED TO ${folderPath}`)
        }
        catch (err) {
    console.error(`✗ Failed to write report for ${outputPath}: ${err.message}`)
        }}
  })
});