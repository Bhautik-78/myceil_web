Unassigned Only = A
Option A + Pending Deployments = B
Option A + B + Unverified Deployments (Sweep Logic) = C

# pull package with 3rd otpion (C)

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/write

# payload

{"mainRecordKey":"4652787805","releases":[{"releaseId":"4652787805","masterReleaseId":"NEWREL COPY","status":"PENDING","creationDate":"2026-01-10T08:14:38-05:00","creationDateFormatted":"Jan 10 2026, 08:14:38 AM","description":"DEMO-REL Desc","requestor":"rchavan@myceli.com","streamId":"CC_TEST_GS_PIPELINE","successorStreamId":"C2M-QA","buildLogExists":false,"deploymentToStreamEligible":false,"productionTarget":false,"verifiedPackageCount":0,"totalPackageCount":0,"errPackageCount":0,"pipelineInfoString":"C2M-MAIN - CC_TEST_GS_PIPELINE (pipeline for cc test)","colorPref":"#000000","packages":[{"packageId":"7439852465","packageDescription":"Test Pkg","packageStatus":"DEPLOYED","packageRequestor":"rchavan@myceli.com","masterPackageId":"PKG_001_TEST","snapshotCount":0,"contentType":"[C2M25x]","infoString":"PKG_001_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":1},{"packageId":"1328405376","packageDescription":"ME Test","packageStatus":"DEPLOYED","packageRequestor":"ZenOpsDemo4@myceli.com","masterPackageId":"ATCO_ME_TEST","snapshotCount":0,"contentType":"[CCS29]","infoString":"ATCO_ME_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":2}],"logGroups":[{"opened":true,"groupName":"January 10, 2026","logs":[{"logMessage":"Cloned from Release 'DEMO-REL'.","logUserName":"rchavan@myceli.com","logSequence":1,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Removal","logEntity":"DEMO-REL"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":3,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"},{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":2,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Addition","logEntity":"PKG_001_TEST"}]}],"builds":[],"warnings":[],"schedule":[],"compareJobs":[],"restoreReleases":[],"reconciliations":[],"compareLogs":[],"compareChartData":[]}],"transactionType":"PULL_REQUEST","pullPackageOption":"C","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

{
"type": "releaseMaintenanceBean",
"allowMaintain": false,
"duplicationRequest": false,
"mainRecordKey": "4652787805",
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 825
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
"pullPackageOption": "C",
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
"logMessage": "Package 'PKG_001_TEST' has been added to this release.",
"logUserName": "rchavan@myceli.com",
"logSequence": 2,
"logCreationDate": "2026-01-10T08:14:38-05:00",
"logCreationDateFormatted": "08:14:38 AM",
"logType": "Package Addition",
"logEntity": "PKG_001_TEST"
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
"stopOnErrorFlag": false,
"streamListWork": [],
"synchronousBuildRequest": false,
"transactionType": "PULL_REQUEST",
"userFunctions": []
}

# input box autocomplete

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/autoComplete

{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"autoCompleteSource":"AVAIL*PACKAGES","term":"GS*|4652787805"}

# note terms is with release id

# response

{
"type": "autoCompleteBean",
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
"threadNumber": 829
},
"uiMessages": [],
"results": [
{
"id": "3202000112",
"label": "GS_PKG-2773248681.C2MC(SEALED) [C2M-QA, C2M-QA, C2M-QA]",
"value": "GS_PKG-2773248681.C2MC(SEALED) [C2M-QA, C2M-QA, C2M-QA]"
},
{
"id": "1634771774",
"label": "GS_PKG(DEPLOYED).............. [C2M-QA]",
"value": "GS_PKG(DEPLOYED).............. [C2M-QA]"
}
]
}

# accept selected proposal(s)

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/write

# payload

{"mainRecordKey":"4652787805","releases":[{"releaseId":"4652787805","masterReleaseId":"NEWREL COPY","status":"PENDING","creationDate":"2026-01-10T08:14:38-05:00","creationDateFormatted":"Jan 10 2026, 08:14:38 AM","description":"DEMO-REL Desc","requestor":"rchavan@myceli.com","streamId":"CC_TEST_GS_PIPELINE","successorStreamId":"C2M-QA","buildLogExists":false,"deploymentToStreamEligible":false,"productionTarget":false,"verifiedPackageCount":0,"totalPackageCount":0,"errPackageCount":0,"pipelineInfoString":"C2M-MAIN - CC_TEST_GS_PIPELINE (pipeline for cc test)","colorPref":"#000000","packages":[{"packageId":"7439852465","packageDescription":"Test Pkg","packageStatus":"DEPLOYED","packageRequestor":"rchavan@myceli.com","masterPackageId":"PKG_001_TEST","snapshotCount":0,"contentType":"[C2M25x]","infoString":"PKG_001_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":1,"isSelected":"Y","rowAction":"C"},{"packageId":"1634771774","packageDescription":"This is test by gs 2","packageStatus":"DEPLOYED","packageRequestor":"rchavan@myceli.com","masterPackageId":"GS_PKG","snapshotCount":0,"contentType":"[C2M25x]","infoString":"GS_PKG(DEPLOYED).............. []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":1},{"packageId":"1328405376","packageDescription":"ME Test","packageStatus":"DEPLOYED","packageRequestor":"ZenOpsDemo4@myceli.com","masterPackageId":"ATCO_ME_TEST","snapshotCount":0,"contentType":"[CCS29]","infoString":"ATCO_ME_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":2}],"logGroups":[{"opened":true,"groupName":"January 10, 2026","logs":[{"logMessage":"Cloned from Release 'DEMO-REL'.","logUserName":"rchavan@myceli.com","logSequence":1,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Removal","logEntity":"DEMO-REL"},{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":2,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":3,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"},{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":4,"logCreationDate":"2026-01-10T08:53:20-05:00","logCreationDateFormatted":"08:53:20 AM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":5,"logCreationDate":"2026-01-10T08:53:20-05:00","logCreationDateFormatted":"08:53:20 AM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"},{"logMessage":"Package 'GS_PKG' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":6,"logCreationDate":"2026-01-10T08:53:20-05:00","logCreationDateFormatted":"08:53:20 AM","logType":"Package Addition","logEntity":"CONVERTED"}]}],"builds":[],"warnings":[],"schedule":[],"compareJobs":[],"restoreReleases":[],"reconciliations":[],"compareLogs":[],"compareChartData":[],"rowAction":"C"}],"transactionType":"REL_MAINT","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# remove selected option (simply remove that package from list and call write api)

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/write

# payload

{"mainRecordKey":"4652787805","releases":[{"releaseId":"4652787805","masterReleaseId":"NEWREL COPY","status":"PENDING","creationDate":"2026-01-10T08:14:38-05:00","creationDateFormatted":"Jan 10 2026, 08:14:38 AM","description":"DEMO-REL Desc","requestor":"rchavan@myceli.com","streamId":"CC_TEST_GS_PIPELINE","successorStreamId":"C2M-QA","buildLogExists":false,"deploymentToStreamEligible":false,"productionTarget":false,"verifiedPackageCount":0,"totalPackageCount":0,"errPackageCount":0,"pipelineInfoString":"C2M-MAIN - CC_TEST_GS_PIPELINE (pipeline for cc test)","colorPref":"#000000","packages":[{"packageId":"7439852465","packageDescription":"Test Pkg","packageStatus":"DEPLOYED","packageRequestor":"rchavan@myceli.com","masterPackageId":"PKG_001_TEST","snapshotCount":0,"contentType":"[C2M25x]","infoString":"PKG_001_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":1},{"packageId":"1634771774","packageDescription":"This is test by gs 2","packageStatus":"DEPLOYED","packageRequestor":"rchavan@myceli.com","masterPackageId":"GS_PKG","snapshotCount":0,"contentType":"[C2M25x]","infoString":"GS_PKG(DEPLOYED).............. []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":1,"isSelected":"Y","rowAction":"D"},{"packageId":"1328405376","packageDescription":"ME Test","packageStatus":"DEPLOYED","packageRequestor":"ZenOpsDemo4@myceli.com","masterPackageId":"ATCO_ME_TEST","snapshotCount":0,"contentType":"[CCS29]","infoString":"ATCO_ME_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":2}],"logGroups":[{"opened":true,"groupName":"January 10, 2026","logs":[{"logMessage":"Cloned from Release 'DEMO-REL'.","logUserName":"rchavan@myceli.com","logSequence":1,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Removal","logEntity":"DEMO-REL"},{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":2,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":3,"logCreationDate":"2026-01-10T08:14:38-05:00","logCreationDateFormatted":"08:14:38 AM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"},{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":4,"logCreationDate":"2026-01-10T08:53:20-05:00","logCreationDateFormatted":"08:53:20 AM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":5,"logCreationDate":"2026-01-10T08:53:20-05:00","logCreationDateFormatted":"08:53:20 AM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"},{"logMessage":"Package 'GS_PKG' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":6,"logCreationDate":"2026-01-10T08:53:20-05:00","logCreationDateFormatted":"08:53:20 AM","logType":"Package Addition","logEntity":"CONVERTED"},{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":7,"logCreationDate":"2026-01-10T09:03:00-05:00","logCreationDateFormatted":"09:03:00 AM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Package 'GS_PKG' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":8,"logCreationDate":"2026-01-10T09:03:00-05:00","logCreationDateFormatted":"09:03:00 AM","logType":"Package Addition","logEntity":"GS_PKG"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":9,"logCreationDate":"2026-01-10T09:03:00-05:00","logCreationDateFormatted":"09:03:00 AM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"}]}],"builds":[],"warnings":[],"schedule":[],"compareJobs":[],"restoreReleases":[],"reconciliations":[],"compareLogs":[],"compareChartData":[],"rowAction":"C"}],"transactionType":"REL_MAINT","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}
