// create an object to set  statuses to new sub-statuses for ease and speed 
const statusBucket = {
"complete:process": "success",
"failed:process" : "failed",
"pending:process": "pending",
"pending-poke:reject": "pending"
}

// declare func that buckets statuses
const getStatus = rawStatus => statusBucket[rawStatus] || "unknown" // "unknown" just in case we get a status value not mentioned above

// declare func that takes raw log line and returns a clean object
const lineParser = rawLogLine => {
    //safer parsing with guards
    if (!rawLogLine.includes("'")) return null;

    let splitText = rawLogLine.split("'"); 
    let statusText = splitText[1]; // assigning 1st index b/c that's where relevant info is for payment status

    // 2nd index is where we have remaining relevant fields for report
        // replace first instance of "-"
        // split all strings/fields between ","
    let getRemainingFields = splitText[2].replace("-","").split(",") 
    
    //invoke map method with trim method to remove potential white spaces in all responses
    .map((x) => x.trim()) 

    // split log by spaces and focus on pulling out the hour the campaign ran
        let findTime = rawLogLine.split(" ");
        let timeFound = findTime[3]
        let findHour = timeFound.split(":")


    // return object with all necessary fields for use in report
return {
    paymentStatus: getStatus(statusText),
    paymentMethod: getRemainingFields[0],
    paymentProcessor: getRemainingFields[1],
    country: getRemainingFields[2],
    campaign: getRemainingFields[3],
    donationAmount: parseFloat(getRemainingFields[5]), // to turn string into a number
    donationCurrency: getRemainingFields[6],
    hourOfCampaign: findHour[0] 
}
}

module.exports = lineParser // exporting func per commonjs style