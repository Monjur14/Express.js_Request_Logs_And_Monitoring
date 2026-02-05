const requestLogs = [];
const MAX_LIMIT = 1000;

function addRequestLog(log){

    // Ensure we don't exceed the maximum limit of logs
    if(requestLogs.length >= 1000){
        requestLogs.shift(); 
        // Remove the oldest log (first element) to make room for the new one    
    }
    requestLogs.push(log);
}

function getRequestLogs(){
    return requestLogs;
}

module.exports = {
    addRequestLog,
    getRequestLogs
}
