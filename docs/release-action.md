# Compare Release

# API URL

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/read

# Payload

{"mainRecordKey":"4652787805","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# Release Compare Submit

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/write

# Payload

{"mainRecordKey":"4652787805","releases":[{"releaseId":"4652787805","masterReleaseId":"NEWREL COPY","status":"PENDING","creationDate":"2026-01-10T08:14:38-05:00","creationDateFormatted":"Jan 10 2026, 08:14:38 AM","description":"DEMO-REL Desc","requestor":"rchavan@myceli.com","streamId":"CC_TEST_GS_PIPELINE","successorStreamId":"C2M-QA","buildLogExists":false,"deploymentToStreamEligible":false,"productionTarget":false,"verifiedPackageCount":0,"totalPackageCount":0,"errPackageCount":0,"pipelineInfoString":"C2M-MAIN - CC_TEST_GS_PIPELINE (pipeline for cc test)","colorPref":"#000000","packages":[{"packageId":"7439852465","packageDescription":"Test Pkg","packageStatus":"DEPLOYED","packageRequestor":"rchavan@myceli.com","masterPackageId":"PKG_001_TEST","snapshotCount":0,"contentType":"[C2M25x]","infoString":"PKG_001_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":1},{"packageId":"1328405376","packageDescription":"ME Test","packageStatus":"DEPLOYED","packageRequestor":"ZenOpsDemo4@myceli.com","masterPackageId":"ATCO_ME_TEST","snapshotCount":0,"contentType":"[CCS29]","infoString":"ATCO_ME_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":2}],"logGroups":[{"opened":true,"groupName":"January 10, 2026","logs":[{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":2,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Cloned from Release 'DEMO-REL'.","logUserName":"rchavan@myceli.com","logSequence":1,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Removal","logEntity":"DEMO-REL"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":3,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":5,"logCreationDate":"2026-01-10T08:53:20-05:00","logCreationDateFormatted":"08:53:20 AM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"},{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":4,"logCreationDate":"2026-01-10T08:53:20-05:00","logCreationDateFormatted":"08:53:20 AM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Package 'GS_PKG' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":6,"logCreationDate":"2026-01-10T08:53:20-05:00","logCreationDateFormatted":"08:53:20 AM","logType":"Package Addition","logEntity":"CONVERTED"},{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":7,"logCreationDate":"2026-01-10T09:03:00-05:00","logCreationDateFormatted":"09:03:00 AM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Package 'GS_PKG' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":8,"logCreationDate":"2026-01-10T09:03:00-05:00","logCreationDateFormatted":"09:03:00 AM","logType":"Package Addition","logEntity":"GS_PKG"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":9,"logCreationDate":"2026-01-10T09:03:00-05:00","logCreationDateFormatted":"09:03:00 AM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"},{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":10,"logCreationDate":"2026-01-10T09:04:40-05:00","logCreationDateFormatted":"09:04:40 AM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Package 'GS_PKG' has been removed from this release.","logUserName":"rchavan@myceli.com","logSequence":11,"logCreationDate":"2026-01-10T09:04:40-05:00","logCreationDateFormatted":"09:04:40 AM","logType":"Package Removal","logEntity":"GS_PKG"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":12,"logCreationDate":"2026-01-10T09:04:40-05:00","logCreationDateFormatted":"09:04:40 AM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"}]}],"builds":[],"warnings":[],"schedule":[],"compareJobs":[],"restoreReleases":[],"reconciliations":[],"compareLogs":[],"compareChartData":[],"numberOfThreads":1,"minThreads":1,"maxThreads":99,"scheduleDateTime":"2026-01-11T14:51:45.793Z"}],"transactionType":"COMPARE","contextUrl":"https://demo1001.myceli.com/mmmWeb","processingOption":"B","scheduleDateTime":"2026-01-11T14:51:45.000Z","numberOfThreads":1,"comparisonEnvironment":"C2m-test-env","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

{
"type": "releaseMaintenanceBean",
"allowMaintain": false,
"duplicationRequest": false,
"mainRecordKey": "0044317980",
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 803
},
"uiMessages": [],
"allowVerify": false,
"batchJobId": "0044317980",
"buildEnabled": false,
"buildEnvironmentListWork": [],
"compareLogs": [],
"comparisonEnvironment": "C2m-test-env",
"contextUrl": "https://demo1001.myceli.com/mmmWeb",
"deferAutoDeployOnBuild": false,
"environmentListWork": [],
"numberOfThreads": 1,
"pipelineMaxReleaseDisplayFilter": 0,
"processingOption": "B",
"pullPackageOption": "A",
"releases": [
{
"releaseId": "4652787805",
"masterReleaseId": "NEWREL COPY",
"status": "PENDING",
"creationDate": "2026-01-10T08:14:38-05:00",
"creationDateFormatted": "Jan 10 2026, 08:14:38 AM",
"description": "DEMO-REL Desc",
"requestor": "rchavan@myceli.com",
"streamId": "CC_TEST_GS_PIPELINE",
"successorStreamId": "C2M-QA",
"buildLogExists": false,
"deploymentToStreamEligible": false,
"productionTarget": false,
"verifiedPackageCount": 0,
"totalPackageCount": 0,
"errPackageCount": 0,
"pipelineInfoString": "C2M-MAIN - CC_TEST_GS_PIPELINE (pipeline for cc test)",
"colorPref": "#000000",
"packages": [
{
"packageId": "7439852465",
"packageDescription": "Test Pkg",
"packageStatus": "DEPLOYED",
"packageRequestor": "rchavan@myceli.com",
"masterPackageId": "PKG_001_TEST",
"snapshotCount": 0,
"contentType": "[C2M25x]",
"infoString": "PKG_001_TEST(DEPLOYED)........ []",
"verifiedFlag": "N",
"isProposedOnly": "N",
"deploymentEligible": false,
"verificationEligible": false,
"validationStatus": "Not Requested",
"errorStatus": false,
"sequence": 1
},
{
"packageId": "1328405376",
"packageDescription": "ME Test",
"packageStatus": "DEPLOYED",
"packageRequestor": "ZenOpsDemo4@myceli.com",
"masterPackageId": "ATCO_ME_TEST",
"snapshotCount": 0,
"contentType": "[CCS29]",
"infoString": "ATCO_ME_TEST(DEPLOYED)........ []",
"verifiedFlag": "N",
"isProposedOnly": "N",
"deploymentEligible": false,
"verificationEligible": false,
"validationStatus": "Not Requested",
"errorStatus": false,
"sequence": 2
}
],
"logGroups": [
{
"opened": true,
"groupName": "January 10, 2026",
"logs": [
{
"logMessage": "Package 'PKG_001_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 2,
"logCreationDate": "2026-01-10T08:14:38-05:00",
"logCreationDateFormatted": "08:14:38 AM",
"logType": "Package Addition",
"logEntity": "PKG_001_TEST"
},
{
"logMessage": "Cloned from Release 'DEMO-REL'.",
"logUserName": "rchavan@myceli.com",
"logSequence": 1,
"logCreationDate": "2026-01-10T08:14:38-05:00",
"logCreationDateFormatted": "08:14:38 AM",
"logType": "Package Removal",
"logEntity": "DEMO-REL"
},
{
"logMessage": "Package 'ATCO_ME_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 3,
"logCreationDate": "2026-01-10T08:14:38-05:00",
"logCreationDateFormatted": "08:14:38 AM",
"logType": "Package Addition",
"logEntity": "ATCO_ME_TEST"
},
{
"logMessage": "Package 'ATCO_ME_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 5,
"logCreationDate": "2026-01-10T08:53:20-05:00",
"logCreationDateFormatted": "08:53:20 AM",
"logType": "Package Addition",
"logEntity": "ATCO_ME_TEST"
},
{
"logMessage": "Package 'PKG_001_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 4,
"logCreationDate": "2026-01-10T08:53:20-05:00",
"logCreationDateFormatted": "08:53:20 AM",
"logType": "Package Addition",
"logEntity": "PKG_001_TEST"
},
{
"logMessage": "Package 'GS_PKG' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 6,
"logCreationDate": "2026-01-10T08:53:20-05:00",
"logCreationDateFormatted": "08:53:20 AM",
"logType": "Package Addition",
"logEntity": "CONVERTED"
},
{
"logMessage": "Package 'PKG_001_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 7,
"logCreationDate": "2026-01-10T09:03:00-05:00",
"logCreationDateFormatted": "09:03:00 AM",
"logType": "Package Addition",
"logEntity": "PKG_001_TEST"
},
{
"logMessage": "Package 'GS_PKG' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 8,
"logCreationDate": "2026-01-10T09:03:00-05:00",
"logCreationDateFormatted": "09:03:00 AM",
"logType": "Package Addition",
"logEntity": "GS_PKG"
},
{
"logMessage": "Package 'ATCO_ME_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 9,
"logCreationDate": "2026-01-10T09:03:00-05:00",
"logCreationDateFormatted": "09:03:00 AM",
"logType": "Package Addition",
"logEntity": "ATCO_ME_TEST"
},
{
"logMessage": "Package 'PKG_001_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 10,
"logCreationDate": "2026-01-10T09:04:40-05:00",
"logCreationDateFormatted": "09:04:40 AM",
"logType": "Package Addition",
"logEntity": "PKG_001_TEST"
},
{
"logMessage": "Package 'GS_PKG' has been removed from this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 11,
"logCreationDate": "2026-01-10T09:04:40-05:00",
"logCreationDateFormatted": "09:04:40 AM",
"logType": "Package Removal",
"logEntity": "GS_PKG"
},
{
"logMessage": "Package 'ATCO_ME_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 12,
"logCreationDate": "2026-01-10T09:04:40-05:00",
"logCreationDateFormatted": "09:04:40 AM",
"logType": "Package Addition",
"logEntity": "ATCO_ME_TEST"
}
]
}
],
"builds": [],
"warnings": [],
"schedule": [],
"compareJobs": [],
"restoreReleases": [],
"reconciliations": [],
"compareLogs": [],
"compareChartData": []
}
],
"scheduleDateTime": "2026-01-11T09:51:45-05:00",
"stopOnErrorFlag": false,
"streamListWork": [],
"synchronousBuildRequest": false,
"transactionType": "COMPARE",
"userFunctions": []
}

# analyze comparison and same api will be used for release compare details by batch job id (with package id)

# api url

https://demo1001.myceli.com/mmmWeb/app/compareMerge/read

# payload

{"packageId":"NO_PACKAGE","batchJobId":"0044317980","maxResults":2000,"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

{
"type": "compareMergeBean",
"allowMaintain": false,
"duplicationRequest": false,
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 809
},
"uiMessages": [],
"batchJobId": "0044317980",
"logs": [],
"maxResults": 2000,
"mergeRequestCount": 0,
"showMatches": false,
"summary": {
"totalSummary": {
"totalMatches": 0,
"totalDeltas": 0,
"totalMissingSource": 0,
"totalMissingTarget": 0
},
"summaryByDataset": [],
"summaryByTable": []
},
"totalResults": 0
}

# release details read

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/read

# payload

{"mainRecordKey":"1134967784","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

{
"type": "releaseMaintenanceBean",
"allowMaintain": true,
"duplicationRequest": false,
"mainRecordKey": "1134967784",
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 824
},
"uiMessages": [],
"allowVerify": true,
"baselineConfigEligibilityFlag": "N",
"buildEnabled": false,
"buildEnvironmentList": [],
"buildEnvironmentListWork": [],
"compareLogs": [],
"deferAutoDeployOnBuild": false,
"environmentListWork": [
{
"environmentName": "C2ME",
"displayText": "C2M (Source Subsetting)"
},
{
"environmentName": "C2MC",
"displayText": "C2M QA Instance"
},
{
"environmentName": "C2m-test-env",
"displayText": "C2m-test-env"
},
{
"environmentName": "CCSDEV",
"displayText": "CCS Development Source"
},
{
"environmentName": "CCSPRT",
"displayText": "CCS Pre-Release Testing (PRT)"
},
{
"environmentName": "MAXDEV",
"displayText": "Maximo Development Instance"
},
{
"environmentName": "MAX-PRT",
"displayText": "Maximo PRT Instance"
},
{
"environmentName": "OIC-DEV",
"displayText": "OIC DEV"
},
{
"environmentName": "Test_GIT",
"displayText": "OIC DEV 2"
},
{
"environmentName": "OICPRT",
"displayText": "OIC Pre-Release Testing (PRT)"
}
],
"numberOfThreads": 0,
"pipelineMaxReleaseDisplayFilter": 0,
"pullPackageOption": "A",
"releases": [
{
"releaseId": "1134967784",
"masterReleaseId": "DEMO-REL",
"status": "PENDING",
"creationDate": "2025-12-23T22:59:36-05:00",
"creationDateFormatted": "Dec 23 2025, 10:59:36 PM",
"description": "DEMO-REL Desc",
"requestor": "rchavan@myceli.com",
"streamId": "CC_TEST_GS_PIPELINE",
"successorStreamId": "C2M-QA",
"buildLogExists": false,
"deploymentToStreamEligible": false,
"productionTarget": false,
"verifiedPackageCount": 0,
"totalPackageCount": 0,
"errPackageCount": 0,
"pipelineInfoString": "C2M-MAIN - CC_TEST_GS_PIPELINE (pipeline for cc test)",
"colorPref": "#000000",
"packages": [
{
"packageId": "7439852465",
"packageDescription": "Test Pkg",
"packageStatus": "DEPLOYED",
"packageRequestor": "rchavan@myceli.com",
"masterPackageId": "PKG_001_TEST",
"snapshotCount": 0,
"contentType": "[C2M25x]",
"infoString": "PKG_001_TEST(DEPLOYED)........ []",
"verifiedFlag": "N",
"isProposedOnly": "N",
"deploymentEligible": false,
"verificationEligible": false,
"validationStatus": "Not Requested",
"errorStatus": false,
"sequence": 1
},
{
"packageId": "1328405376",
"packageDescription": "ME Test",
"packageStatus": "DEPLOYED",
"packageRequestor": "ZenOpsDemo4@myceli.com",
"masterPackageId": "ATCO_ME_TEST",
"snapshotCount": 0,
"contentType": "[CCS29]",
"infoString": "ATCO_ME_TEST(DEPLOYED)........ []",
"verifiedFlag": "N",
"isProposedOnly": "N",
"deploymentEligible": false,
"verificationEligible": false,
"validationStatus": "Not Requested",
"errorStatus": false,
"sequence": 2
}
],
"logGroups": [
{
"opened": true,
"groupName": "December 23, 2025",
"logs": [
{
"logMessage": "Package 'PKG_001_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 1,
"logCreationDate": "2025-12-23T22:59:36-05:00",
"logCreationDateFormatted": "10:59:36 PM",
"logType": "Package Addition",
"logEntity": "CONVERTED"
},
{
"logMessage": "Package 'ATCO_ME_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 2,
"logCreationDate": "2025-12-23T22:59:36-05:00",
"logCreationDateFormatted": "10:59:36 PM",
"logType": "Package Addition",
"logEntity": "CONVERTED"
},
{
"logMessage": "Package 'PKG_001_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 3,
"logCreationDate": "2025-12-23T23:11:55-05:00",
"logCreationDateFormatted": "11:11:55 PM",
"logType": "Package Addition",
"logEntity": "PKG_001_TEST"
},
{
"logMessage": "Package 'ATCO_ME_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 4,
"logCreationDate": "2025-12-23T23:11:55-05:00",
"logCreationDateFormatted": "11:11:55 PM",
"logType": "Package Addition",
"logEntity": "ATCO_ME_TEST"
}
]
},
{
"opened": true,
"groupName": "January 10, 2026",
"logs": [
{
"logMessage": "Package 'PKG_001_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 5,
"logCreationDate": "2026-01-10T07:56:58-05:00",
"logCreationDateFormatted": "07:56:58 AM",
"logType": "Package Addition",
"logEntity": "PKG_001_TEST"
},
{
"logMessage": "Package 'ATCO_ME_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 6,
"logCreationDate": "2026-01-10T07:56:58-05:00",
"logCreationDateFormatted": "07:56:58 AM",
"logType": "Package Addition",
"logEntity": "ATCO_ME_TEST"
}
]
}
],
"builds": [],
"warnings": [],
"schedule": [],
"compareJobs": [
{
"batchJobId": "0045213940",
"compareTarget": "CCSDEV",
"dateCompared": "Jan 11 2026, 10:10:08 AM",
"packageId": "NO_PACKAGE"
}
],
"restoreReleases": [],
"reconciliations": [
{
"reconId": "5192602244",
"sequence": 0,
"threadNumber": 0,
"target": "CCSDEV",
"dataset": "PREM TYPE",
"table": "CI_PREM_TYPE",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1,
"addedString": [],
"updatedString": [],
"deletedString": []
},
{
"reconId": "5192602244",
"sequence": 0,
"threadNumber": 0,
"target": "CCSDEV",
"dataset": "PREM TYPE",
"table": "CI_PREM_TYPE_L",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1,
"addedString": [],
"updatedString": [],
"deletedString": []
},
{
"reconId": "5192602244",
"sequence": 0,
"threadNumber": 0,
"target": "CCSDEV",
"dataset": "F1-BUS OBJ",
"table": "F1_BUS_OBJ",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1,
"addedString": [],
"updatedString": [],
"deletedString": []
},
{
"reconId": "5192602244",
"sequence": 0,
"threadNumber": 0,
"target": "CCSDEV",
"dataset": "F1-BUS OBJ",
"table": "F1_BUS_OBJ_L",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1,
"addedString": [],
"updatedString": [],
"deletedString": []
},
{
"reconId": "5192602244",
"sequence": 0,
"threadNumber": 0,
"target": "CCSDEV",
"dataset": "F1-BUS OBJ",
"table": "F1_SCHEMA",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1,
"addedString": [],
"updatedString": [],
"deletedString": []
}
],
"compareLogs": [
{
"reconId": "5192602244",
"status": "Complete",
"target": "CCSDEV",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"deltas": 0,
"missingSource": 0,
"missingTarget": 0,
"batchJobId": "0045213940"
}
],
"compareChartData": [
{
"d": "2025-06-12 12:47:11.0",
"t": "Delta",
"c": 0
},
{
"d": "2025-06-12 12:47:11.0",
"t": "Missing Source",
"c": 0
},
{
"d": "2025-06-12 12:47:11.0",
"t": "Missing Target",
"c": 0
},
{
"d": "2026-01-11 10:10:20.0",
"t": "Delta",
"c": 0
},
{
"d": "2026-01-11 10:10:20.0",
"t": "Missing Source",
"c": 0
},
{
"d": "2026-01-11 10:10:20.0",
"t": "Missing Target",
"c": 0
}
]
}
],
"stopOnErrorFlag": false,
"streamListWork": [
{
"streamId": "CCS-PRT",
"displayText": "CCS Pre-Release Testing",
"predecessorStream": "CCS-SIT",
"projectStreamId": "CCS-MAIN",
"conflictReview": false,
"infoString": "CCS-MAIN - CCS Pre-Release Testing",
"releases": []
},
{
"streamId": "CC_TEST_GS_PIPELINE",
"displayText": "pipeline for cc test",
"predecessorStream": "C2M-QA",
"projectStreamId": "C2M-MAIN",
"conflictReview": false,
"infoString": "C2M-MAIN - pipeline for cc test",
"releases": []
},
{
"streamId": "C2M-QA",
"displayText": "C2M QA",
"projectStreamId": "C2M-MAIN",
"conflictReview": false,
"infoString": "C2M-MAIN - C2M QA",
"releases": []
},
{
"streamId": "CCS-SIT",
"displayText": "CCS System Integration Testing",
"projectStreamId": "CCS-MAIN",
"conflictReview": false,
"infoString": "CCS-MAIN - CCS System Integration Testing",
"releases": []
},
{
"streamId": "MAX-PRT",
"displayText": "Maximo PRT",
"projectStreamId": "MAX-MAIN",
"conflictReview": false,
"infoString": "MAX-MAIN - Maximo PRT",
"releases": []
},
{
"streamId": "OIC-PRT",
"displayText": "OIC PRT",
"projectStreamId": "OIC-MAIN",
"conflictReview": false,
"infoString": "OIC-MAIN - OIC PRT",
"releases": []
}
],
"synchronousBuildRequest": false,
"transactionType": "REL_LIST",
"userFunctions": [
"DEPLOY",
"COMPARE",
"CODEGEN"
]
}

# release compare details by batch job id

# API URL

https://demo1001.myceli.com/mmmWeb/app/compareMerge/read

# payload

{"packageId":"1717924094","batchJobId":"0034431440","maxResults":2000,"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

{
"type": "compareMergeBean",
"allowMaintain": false,
"duplicationRequest": false,
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 833
},
"uiMessages": [],
"batchJobId": "0034431440",
"logs": [],
"maxResults": 2000,
"mergeRequestCount": 0,
"packageId": "1717924094",
"showMatches": false,
"summary": {
"totalSummary": {
"totalMatches": 0,
"totalDeltas": 0,
"totalMissingSource": 0,
"totalMissingTarget": 0
},
"summaryByDataset": [],
"summaryByTable": []
},
"totalResults": 0
}

# archive release

# api url

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/write

# payload

{"mainRecordKey":"1134967784","releases":[{"releaseId":"1134967784","masterReleaseId":"DEMO-REL","status":"ARCHIVED","creationDate":"2025-12-23T22:59:36-05:00","creationDateFormatted":"Dec 23 2025, 10:59:36 PM","description":"DEMO-REL Desc","requestor":"rchavan@myceli.com","streamId":"CC_TEST_GS_PIPELINE","successorStreamId":"C2M-QA","buildLogExists":false,"deploymentToStreamEligible":false,"productionTarget":false,"verifiedPackageCount":0,"totalPackageCount":0,"errPackageCount":0,"pipelineInfoString":"C2M-MAIN - CC_TEST_GS_PIPELINE (pipeline for cc test)","colorPref":"#000000","packages":[{"packageId":"7439852465","packageDescription":"Test Pkg","packageStatus":"DEPLOYED","packageRequestor":"rchavan@myceli.com","masterPackageId":"PKG_001_TEST","snapshotCount":0,"contentType":"[C2M25x]","infoString":"PKG_001_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":1},{"packageId":"1328405376","packageDescription":"ME Test","packageStatus":"DEPLOYED","packageRequestor":"ZenOpsDemo4@myceli.com","masterPackageId":"ATCO_ME_TEST","snapshotCount":0,"contentType":"[CCS29]","infoString":"ATCO_ME_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":2}],"logGroups":[{"opened":true,"groupName":"December 23, 2025","logs":[{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":1,"logCreationDate":"2025-12-23T22:59:36-05:00","logCreationDateFormatted":"10:59:36 PM","logType":"Package Addition","logEntity":"CONVERTED"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":2,"logCreationDate":"2025-12-23T22:59:36-05:00","logCreationDateFormatted":"10:59:36 PM","logType":"Package Addition","logEntity":"CONVERTED"},{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":3,"logCreationDate":"2025-12-23T23:11:55-05:00","logCreationDateFormatted":"11:11:55 PM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":4,"logCreationDate":"2025-12-23T23:11:55-05:00","logCreationDateFormatted":"11:11:55 PM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"}]},{"opened":true,"groupName":"January 10, 2026","logs":[{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":5,"logCreationDate":"2026-01-10T07:56:58-05:00","logCreationDateFormatted":"07:56:58 AM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":6,"logCreationDate":"2026-01-10T07:56:58-05:00","logCreationDateFormatted":"07:56:58 AM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"}]}],"builds":[],"warnings":[],"schedule":[],"compareJobs":[{"batchJobId":"0045213940","compareTarget":"CCSDEV","dateCompared":"Jan 11 2026, 10:10:08 AM","packageId":"NO_PACKAGE"}],"restoreReleases":[],"reconciliations":[{"reconId":"5192602244","sequence":0,"threadNumber":0,"target":"CCSDEV","dataset":"PREM TYPE","table":"CI_PREM_TYPE","formattedDate":"Jan 11 2026, 10:10:20 AM","processed":0,"added":0,"updated":0,"deleted":0,"matched":1,"addedString":[],"updatedString":[],"deletedString":[]},{"reconId":"5192602244","sequence":0,"threadNumber":0,"target":"CCSDEV","dataset":"PREM TYPE","table":"CI_PREM_TYPE_L","formattedDate":"Jan 11 2026, 10:10:20 AM","processed":0,"added":0,"updated":0,"deleted":0,"matched":1,"addedString":[],"updatedString":[],"deletedString":[]},{"reconId":"5192602244","sequence":0,"threadNumber":0,"target":"CCSDEV","dataset":"F1-BUS OBJ","table":"F1_BUS_OBJ","formattedDate":"Jan 11 2026, 10:10:20 AM","processed":0,"added":0,"updated":0,"deleted":0,"matched":1,"addedString":[],"updatedString":[],"deletedString":[]},{"reconId":"5192602244","sequence":0,"threadNumber":0,"target":"CCSDEV","dataset":"F1-BUS OBJ","table":"F1_BUS_OBJ_L","formattedDate":"Jan 11 2026, 10:10:20 AM","processed":0,"added":0,"updated":0,"deleted":0,"matched":1,"addedString":[],"updatedString":[],"deletedString":[]},{"reconId":"5192602244","sequence":0,"threadNumber":0,"target":"CCSDEV","dataset":"F1-BUS OBJ","table":"F1_SCHEMA","formattedDate":"Jan 11 2026, 10:10:20 AM","processed":0,"added":0,"updated":0,"deleted":0,"matched":1,"addedString":[],"updatedString":[],"deletedString":[]}],"compareLogs":[{"reconId":"5192602244","status":"Complete","target":"CCSDEV","formattedDate":"Jan 11 2026, 10:10:20 AM","deltas":0,"missingSource":0,"missingTarget":0,"batchJobId":"0045213940"}],"compareChartData":[{"d":"2025-06-12 12:47:11.0","t":"Delta","c":0},{"d":"2025-06-12 12:47:11.0","t":"Missing Source","c":0},{"d":"2025-06-12 12:47:11.0","t":"Missing Target","c":0},{"d":"2026-01-11 10:10:20.0","t":"Delta","c":0},{"d":"2026-01-11 10:10:20.0","t":"Missing Source","c":0},{"d":"2026-01-11 10:10:20.0","t":"Missing Target","c":0}],"rowAction":"C"}],"transactionType":"REL_MAINT","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# Response

{
"type": "releaseMaintenanceBean",
"allowMaintain": false,
"duplicationRequest": false,
"mainRecordKey": "1134967784",
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 841
},
"uiMessages": [],
"allowVerify": false,
"buildEnabled": false,
"buildEnvironmentListWork": [],
"compareLogs": [],
"deferAutoDeployOnBuild": false,
"environmentListWork": [],
"numberOfThreads": 0,
"pipelineMaxReleaseDisplayFilter": 0,
"pullPackageOption": "A",
"releases": [
{
"releaseId": "1134967784",
"masterReleaseId": "DEMO-REL",
"status": "ARCHIVED",
"creationDate": "2025-12-23T22:59:36-05:00",
"creationDateFormatted": "Dec 23 2025, 10:59:36 PM",
"description": "DEMO-REL Desc",
"requestor": "rchavan@myceli.com",
"streamId": "CC_TEST_GS_PIPELINE",
"successorStreamId": "C2M-QA",
"buildLogExists": false,
"deploymentToStreamEligible": false,
"productionTarget": false,
"verifiedPackageCount": 0,
"totalPackageCount": 0,
"errPackageCount": 0,
"pipelineInfoString": "C2M-MAIN - CC_TEST_GS_PIPELINE (pipeline for cc test)",
"colorPref": "#000000",
"packages": [
{
"packageId": "7439852465",
"packageDescription": "Test Pkg",
"packageStatus": "DEPLOYED",
"packageRequestor": "rchavan@myceli.com",
"masterPackageId": "PKG_001_TEST",
"snapshotCount": 0,
"contentType": "[C2M25x]",
"infoString": "PKG_001_TEST(DEPLOYED)........ []",
"verifiedFlag": "N",
"isProposedOnly": "N",
"deploymentEligible": false,
"verificationEligible": false,
"validationStatus": "Not Requested",
"errorStatus": false,
"sequence": 1
},
{
"packageId": "1328405376",
"packageDescription": "ME Test",
"packageStatus": "DEPLOYED",
"packageRequestor": "ZenOpsDemo4@myceli.com",
"masterPackageId": "ATCO_ME_TEST",
"snapshotCount": 0,
"contentType": "[CCS29]",
"infoString": "ATCO_ME_TEST(DEPLOYED)........ []",
"verifiedFlag": "N",
"isProposedOnly": "N",
"deploymentEligible": false,
"verificationEligible": false,
"validationStatus": "Not Requested",
"errorStatus": false,
"sequence": 2
}
],
"logGroups": [
{
"opened": true,
"groupName": "December 23, 2025",
"logs": [
{
"logMessage": "Package 'PKG_001_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 1,
"logCreationDate": "2025-12-23T22:59:36-05:00",
"logCreationDateFormatted": "10:59:36 PM",
"logType": "Package Addition",
"logEntity": "CONVERTED"
},
{
"logMessage": "Package 'ATCO_ME_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 2,
"logCreationDate": "2025-12-23T22:59:36-05:00",
"logCreationDateFormatted": "10:59:36 PM",
"logType": "Package Addition",
"logEntity": "CONVERTED"
},
{
"logMessage": "Package 'PKG_001_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 3,
"logCreationDate": "2025-12-23T23:11:55-05:00",
"logCreationDateFormatted": "11:11:55 PM",
"logType": "Package Addition",
"logEntity": "PKG_001_TEST"
},
{
"logMessage": "Package 'ATCO_ME_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 4,
"logCreationDate": "2025-12-23T23:11:55-05:00",
"logCreationDateFormatted": "11:11:55 PM",
"logType": "Package Addition",
"logEntity": "ATCO_ME_TEST"
}
]
},
{
"opened": true,
"groupName": "January 10, 2026",
"logs": [
{
"logMessage": "Package 'PKG_001_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 5,
"logCreationDate": "2026-01-10T07:56:58-05:00",
"logCreationDateFormatted": "07:56:58 AM",
"logType": "Package Addition",
"logEntity": "PKG_001_TEST"
},
{
"logMessage": "Package 'ATCO_ME_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 6,
"logCreationDate": "2026-01-10T07:56:58-05:00",
"logCreationDateFormatted": "07:56:58 AM",
"logType": "Package Addition",
"logEntity": "ATCO_ME_TEST"
}
]
}
],
"builds": [],
"warnings": [],
"schedule": [],
"compareJobs": [
{
"batchJobId": "0045213940",
"compareTarget": "CCSDEV",
"dateCompared": "Jan 11 2026, 10:10:08 AM",
"packageId": "NO_PACKAGE"
}
],
"restoreReleases": [],
"reconciliations": [
{
"reconId": "5192602244",
"sequence": 0,
"threadNumber": 0,
"target": "CCSDEV",
"dataset": "PREM TYPE",
"table": "CI_PREM_TYPE",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1,
"addedString": [],
"updatedString": [],
"deletedString": []
},
{
"reconId": "5192602244",
"sequence": 0,
"threadNumber": 0,
"target": "CCSDEV",
"dataset": "PREM TYPE",
"table": "CI_PREM_TYPE_L",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1,
"addedString": [],
"updatedString": [],
"deletedString": []
},
{
"reconId": "5192602244",
"sequence": 0,
"threadNumber": 0,
"target": "CCSDEV",
"dataset": "F1-BUS OBJ",
"table": "F1_BUS_OBJ",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1,
"addedString": [],
"updatedString": [],
"deletedString": []
},
{
"reconId": "5192602244",
"sequence": 0,
"threadNumber": 0,
"target": "CCSDEV",
"dataset": "F1-BUS OBJ",
"table": "F1_BUS_OBJ_L",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1,
"addedString": [],
"updatedString": [],
"deletedString": []
},
{
"reconId": "5192602244",
"sequence": 0,
"threadNumber": 0,
"target": "CCSDEV",
"dataset": "F1-BUS OBJ",
"table": "F1_SCHEMA",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1,
"addedString": [],
"updatedString": [],
"deletedString": []
}
],
"compareLogs": [
{
"reconId": "5192602244",
"status": "Complete",
"target": "CCSDEV",
"formattedDate": "Jan 11 2026, 10:10:20 AM",
"deltas": 0,
"missingSource": 0,
"missingTarget": 0,
"batchJobId": "0045213940"
}
],
"compareChartData": [
{
"d": "2025-06-12 12:47:11.0",
"t": "Delta",
"c": 0
},
{
"d": "2025-06-12 12:47:11.0",
"t": "Missing Source",
"c": 0
},
{
"d": "2025-06-12 12:47:11.0",
"t": "Missing Target",
"c": 0
},
{
"d": "2026-01-11 10:10:20.0",
"t": "Delta",
"c": 0
},
{
"d": "2026-01-11 10:10:20.0",
"t": "Missing Source",
"c": 0
},
{
"d": "2026-01-11 10:10:20.0",
"t": "Missing Target",
"c": 0
}
]
}
],
"stopOnErrorFlag": false,
"streamListWork": [],
"synchronousBuildRequest": false,
"transactionType": "REL_MAINT",
"userFunctions": []
}
