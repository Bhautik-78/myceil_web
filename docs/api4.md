# refresh package

https://demo1001.myceli.com/mmmWeb/app/packageMaint/write

# payload

{"mainRecordKey":"3356045481","packages":[{"packageId":"3356045481","packageType":"CONFIG","status":"PENDING","requestor":"rchavan@myceli.com","creationDate":"2026-01-06T11:54:14-05:00","masterPackageId":"GSTEST_CLONE","description":"DUMMY-PKG DESC","totalSnapshotItems":0,"contentType":"","allowArchive":"Y","configPackageFlag":"Y","activeWorkflowFlag":"N","allowAccess":true,"notes":[],"versionedItems":[],"packageData":[],"allowMaintain":true,"replicationCount":0,"rowAction":"C","targetReleaseId":null}],"transactionType":"REFRESH","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"OIC_V3"}}

# response

{
"type": "packageMaintenanceBean",
"allowMaintain": false,
"duplicationRequest": false,
"mainRecordKey": "3356045481",
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 854
},
"uiMessages": [],
"allowCompare": false,
"filterByCurrentUser": false,
"filterByOpen": false,
"includeAttachments": false,
"numberOfThreads": 0,
"packageTypes": [
{
"packageTypeCode": "CONFIG",
"packageTypeDisplayText": "Configuration"
},
{
"packageTypeCode": "XACTION",
"packageTypeDisplayText": "Transactional"
}
],
"packages": [
{
"packageId": "3356045481",
"packageType": "CONFIG",
"status": "PENDING",
"requestor": "rchavan@myceli.com",
"creationDate": "2026-01-06T11:54:14-05:00",
"creationDateFormatted": "Jan 6 2026, 11:54:14 AM",
"masterPackageId": "GSTEST_CLONE",
"description": "DUMMY-PKG DESC",
"totalSnapshotItems": 0,
"contentType": "",
"allowArchive": "Y",
"configPackageFlag": "Y",
"activeWorkflowFlag": "N",
"allowAccess": true,
"availableActions": [],
"snapshots": [
{
"snapshotId": 814251454817767,
"dataset": "ACCT MGMT GR",
"datasetInfo": "Account Management Group (ACCT MGMT GR)",
"infoString": "KEYACCT ",
"sourceEnv": "C2MC",
"creationDate": "2026-01-06T12:47:15.221-05:00",
"creationDateFormatted": "Jan 6 2026, 12:47:15 PM",
"isHierarchial": false,
"isNoted": false,
"cleanupOnlyFlag": "N",
"csvHeaders": {
"entry": []
}
}
],
"logs": [
{
"logMessage": "Package Status change from INITIAL to PENDING",
"logUserName": "rchavan@myceli.com",
"logSequence": 1,
"logCreationDate": "2026-01-06T11:54:14-05:00",
"logCreationDateFormatted": "Jan 6 2026, 11:54:14 AM"
}
],
"notes": [],
"versionedItems": [],
"migrationRequests": [],
"compareJobs": [],
"userGroupWorkList": [
{
"auditLogs": [],
"users": [],
"roles": []
},
{
"auditLogs": [],
"id": "C2MC_EMAIL_GROUP",
"displayText": "C2MC Email Notification Group",
"users": [],
"roles": []
},
{
"auditLogs": [],
"id": "C2m-test-env_EMAIL_GROUP",
"displayText": "C2m-test-env Email Notification Group",
"users": [],
"roles": []
},
{
"auditLogs": [],
"id": "SYSTEM",
"displayText": "System Administrators",
"users": [],
"roles": []
}
],
"packageData": [],
"reconciliations": [],
"relatedReleases": []
}
],
"snapshotMaxResults": 300,
"snapshotTotalResults": 1,
"sourceControlListWork": [],
"transactionType": "REFRESH",
"triggeredFromUI": true
}

# reset package

https://demo1001.myceli.com/mmmWeb/app/packageMaint/write

# payload

{
"type": "packageMaintenanceBean",
"allowMaintain": false,
"duplicationRequest": false,
"mainRecordKey": "3356045481",
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 854
},
"uiMessages": [],
"allowCompare": false,
"filterByCurrentUser": false,
"filterByOpen": false,
"includeAttachments": false,
"numberOfThreads": 0,
"packageTypes": [
{
"packageTypeCode": "CONFIG",
"packageTypeDisplayText": "Configuration"
},
{
"packageTypeCode": "XACTION",
"packageTypeDisplayText": "Transactional"
}
],
"packages": [
{
"packageId": "3356045481",
"packageType": "CONFIG",
"status": "PENDING",
"requestor": "rchavan@myceli.com",
"creationDate": "2026-01-06T11:54:14-05:00",
"creationDateFormatted": "Jan 6 2026, 11:54:14 AM",
"masterPackageId": "GSTEST_CLONE",
"description": "DUMMY-PKG DESC",
"totalSnapshotItems": 0,
"contentType": "",
"allowArchive": "Y",
"configPackageFlag": "Y",
"activeWorkflowFlag": "N",
"allowAccess": true,
"availableActions": [],
"snapshots": [
{
"snapshotId": 814251454817767,
"dataset": "ACCT MGMT GR",
"datasetInfo": "Account Management Group (ACCT MGMT GR)",
"infoString": "KEYACCT ",
"sourceEnv": "C2MC",
"creationDate": "2026-01-06T12:47:15.221-05:00",
"creationDateFormatted": "Jan 6 2026, 12:47:15 PM",
"isHierarchial": false,
"isNoted": false,
"cleanupOnlyFlag": "N",
"csvHeaders": {
"entry": []
}
}
],
"logs": [
{
"logMessage": "Package Status change from INITIAL to PENDING",
"logUserName": "rchavan@myceli.com",
"logSequence": 1,
"logCreationDate": "2026-01-06T11:54:14-05:00",
"logCreationDateFormatted": "Jan 6 2026, 11:54:14 AM"
}
],
"notes": [],
"versionedItems": [],
"migrationRequests": [],
"compareJobs": [],
"userGroupWorkList": [
{
"auditLogs": [],
"users": [],
"roles": []
},
{
"auditLogs": [],
"id": "C2MC_EMAIL_GROUP",
"displayText": "C2MC Email Notification Group",
"users": [],
"roles": []
},
{
"auditLogs": [],
"id": "C2m-test-env_EMAIL_GROUP",
"displayText": "C2m-test-env Email Notification Group",
"users": [],
"roles": []
},
{
"auditLogs": [],
"id": "SYSTEM",
"displayText": "System Administrators",
"users": [],
"roles": []
}
],
"packageData": [],
"reconciliations": [],
"relatedReleases": []
}
],
"snapshotMaxResults": 300,
"snapshotTotalResults": 1,
"sourceControlListWork": [],
"transactionType": "REFRESH",
"triggeredFromUI": true
}

# response

{
"type": "packageMaintenanceBean",
"allowMaintain": false,
"duplicationRequest": false,
"mainRecordKey": "3356045481",
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "OIC_V3",
"threadNumber": 857
},
"uiMessages": [],
"allowCompare": false,
"filterByCurrentUser": false,
"filterByOpen": false,
"includeAttachments": false,
"numberOfThreads": 0,
"packageTypes": [
{
"packageTypeCode": "CONFIG",
"packageTypeDisplayText": "Configuration"
},
{
"packageTypeCode": "XACTION",
"packageTypeDisplayText": "Transactional"
}
],
"packages": [
{
"packageId": "3356045481",
"packageType": "CONFIG",
"status": "PENDING",
"requestor": "rchavan@myceli.com",
"creationDate": "2026-01-06T11:54:14-05:00",
"creationDateFormatted": "Jan 6 2026, 11:54:14 AM",
"masterPackageId": "GSTEST_CLONE",
"description": "DUMMY-PKG DESC",
"totalSnapshotItems": 0,
"contentType": "",
"allowArchive": "Y",
"configPackageFlag": "Y",
"activeWorkflowFlag": "N",
"allowAccess": true,
"availableActions": [],
"snapshots": [],
"logs": [
{
"logMessage": "Package Status change from INITIAL to PENDING",
"logUserName": "rchavan@myceli.com",
"logSequence": 1,
"logCreationDate": "2026-01-06T11:54:14-05:00",
"logCreationDateFormatted": "Jan 6 2026, 11:54:14 AM"
}
],
"notes": [],
"versionedItems": [],
"migrationRequests": [],
"compareJobs": [],
"userGroupWorkList": [
{
"auditLogs": [],
"users": [],
"roles": []
},
{
"auditLogs": [],
"id": "C2MC_EMAIL_GROUP",
"displayText": "C2MC Email Notification Group",
"users": [],
"roles": []
},
{
"auditLogs": [],
"id": "C2m-test-env_EMAIL_GROUP",
"displayText": "C2m-test-env Email Notification Group",
"users": [],
"roles": []
},
{
"auditLogs": [],
"id": "SYSTEM",
"displayText": "System Administrators",
"users": [],
"roles": []
}
],
"packageData": [],
"reconciliations": [],
"relatedReleases": []
}
],
"snapshotMaxResults": 300,
"snapshotTotalResults": 0,
"sourceControlListWork": [
{
"sourceControlDefinition": "OIC-DEV",
"displayText": "OIC DEV"
},
{
"sourceControlDefinition": "Test_GIT",
"displayText": "OIC DEV 2"
},
{
"sourceControlDefinition": "OICPRT",
"displayText": "OIC Pre-Release Testing (PRT)"
}
],
"transactionType": "CLEAR",
"triggeredFromUI": true
}
