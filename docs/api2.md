# api url

https://demo1001.myceli.com/mmmWeb/app/packageMaint/read

# request :

{"mainRecordKey":"1333684557","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response :

{
"type": "packageMaintenanceBean",
"allowMaintain": true,
"duplicationRequest": false,
"mainRecordKey": "1333684557",
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 876
},
"uiMessages": [],
"allowCompare": true,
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
"packageId": "1333684557",
"packageType": "CONFIG",
"status": "SEALED",
"workflowStatus": "REJECTED",
"requestor": "rchavan@myceli.com",
"creationDate": "2025-12-24T06:25:48-05:00",
"creationDateFormatted": "Dec 24 2025, 06:25:48 AM",
"masterPackageId": "DUMMY-PKG1",
"description": "DUMMY-PKG1 desc",
"totalSnapshotItems": 0,
"contentType": "",
"allowArchive": "Y",
"configPackageFlag": "Y",
"activeWorkflowFlag": "N",
"allowAccess": true,
"availableActions": [],
"snapshots": [
{
"snapshotId": 886412802675667,
"dataset": "NT XID",
"datasetInfo": "External System (NT XID)",
"infoString": "C2M-ALLIANCE ",
"sourceEnv": "C2MC",
"creationDate": "2025-12-24T06:36:48.214-05:00",
"creationDateFormatted": "Dec 24 2025, 06:36:48 AM",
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
"logCreationDate": "2025-12-24T06:25:48-05:00",
"logCreationDateFormatted": "Dec 24 2025, 06:25:48 AM"
},
{
"logMessage": "Extracted NT XID using Key Value: NT_XID_CD=C2M-ALLIANCE | and Snapshot Profile: ",
"logUserName": "rchavan@myceli.com",
"logSequence": 2,
"logCreationDate": "2025-12-24T06:36:47-05:00",
"logCreationDateFormatted": "Dec 24 2025, 06:36:47 AM"
},
{
"logMessage": "Package Status change from PENDING to SEALED",
"logUserName": "rchavan@myceli.com",
"logSequence": 3,
"logCreationDate": "2026-01-02T07:25:53-05:00",
"logCreationDateFormatted": "Jan 2 2026, 07:25:53 AM"
},
{
"logMessage": "Workflow Status change from SUBMITTED to APPROVED",
"logUserName": "rchavan@myceli.com",
"logSequence": 4,
"logCreationDate": "2026-01-02T07:25:53-05:00",
"logCreationDateFormatted": "Jan 2 2026, 07:25:53 AM"
},
{
"logMessage": "Workflow Status change from SUBMITTED to REJECTED",
"logUserName": "rchavan@myceli.com",
"logSequence": 5,
"logCreationDate": "2026-01-02T08:57:43-05:00",
"logCreationDateFormatted": "Jan 2 2026, 08:57:43 AM"
}
],
"notes": [],
"versionedItems": [],
"migrationRequests": [
{
"requestId": "2287970275",
"requestor": "RCHAVAN@MYCELI.COM",
"targetDefinition": "C2M-QA",
"workflowStatus": "REJECTED",
"workflowType": "DEFAULT",
"creationDateFormatted": "Jan 2 2026, 07:33:27 AM",
"creationDate": "2026-01-02T07:33:27-05:00",
"targetDefinitionDisplay": "C2M QA",
"valStatusDisplay": "N/A",
"valDateFormatted": "Jan 2 2026, 07:33:27 AM",
"workflowLogs": [
{
"logMessage": "Workflow Status change from SUBMITTED to REJECTED -- \nlet's try to reject",
"logUserName": "rchavan@myceli.com",
"logSequence": 3,
"logCreationDate": "2026-01-02T08:57:43-05:00",
"logCreationDateFormatted": "Jan 2 2026, 08:57:43 AM",
"role": "MIG-APPR-DFLT",
"roleDisplayText": "Migration Approver (Default)"
},
{
"logMessage": "Workflow Status change from to SUBMITTED -- \nsdfsdf",
"logUserName": "rchavan@myceli.com",
"logSequence": 1,
"logCreationDate": "2026-01-02T07:33:27-05:00",
"logCreationDateFormatted": "Jan 2 2026, 07:33:27 AM",
"role": "PACKAGE-MAINT",
"roleDisplayText": "Package Maintenance"
}
]
},
{
"requestId": "1988158235",
"requestor": "RCHAVAN@MYCELI.COM",
"targetDefinition": "C2M-QA",
"workflowStatus": "APPROVED",
"workflowType": "DEFAULT",
"creationDateFormatted": "Jan 2 2026, 06:28:05 AM",
"creationDate": "2026-01-02T06:28:05-05:00",
"targetDefinitionDisplay": "C2M QA",
"valStatusDisplay": "N/A",
"valDateFormatted": "Jan 2 2026, 06:28:05 AM",
"workflowLogs": [
{
"logMessage": "Workflow Status change from SUBMITTED to APPROVED -- \ntest",
"logUserName": "rchavan@myceli.com",
"logSequence": 3,
"logCreationDate": "2026-01-02T07:25:53-05:00",
"logCreationDateFormatted": "Jan 2 2026, 07:25:53 AM",
"role": "MIG-APPR-DFLT",
"roleDisplayText": "Migration Approver (Default)"
},
{
"logMessage": "Workflow Status change from to SUBMITTED -- \n234234",
"logUserName": "rchavan@myceli.com",
"logSequence": 1,
"logCreationDate": "2026-01-02T06:28:05-05:00",
"logCreationDateFormatted": "Jan 2 2026, 06:28:05 AM",
"role": "PACKAGE-MAINT",
"roleDisplayText": "Package Maintenance"
}
]
}
],
"compareJobs": [
{
"batchJobId": "0040375550",
"compareTarget": "C2MC",
"dateCompared": "Dec 29 2026, 12:23:05 AM",
"packageId": "1333684557"
}
],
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
"reconciliations": [
{
"reconId": "1513138758",
"sequence": 1,
"threadNumber": 1,
"target": "C2MC",
"dataset": "NT XID",
"table": "CI_NT_XID",
"formattedDate": "Dec 29 2026, 12:23:03 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1
},
{
"reconId": "1513138758",
"sequence": 2,
"threadNumber": 1,
"target": "C2MC",
"dataset": "NT XID",
"table": "F1_EXTSYS_OUTMSG_PROF",
"formattedDate": "Dec 29 2026, 12:23:03 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1
},
{
"reconId": "1513138758",
"sequence": 3,
"threadNumber": 1,
"target": "C2MC",
"dataset": "NT XID",
"table": "CI_NT_XID_L",
"formattedDate": "Dec 29 2026, 12:23:03 AM",
"processed": 0,
"added": 0,
"updated": 0,
"deleted": 0,
"matched": 1
}
],
"relatedReleases": []
}
],
"snapshotMaxResults": 300,
"snapshotTotalResults": 1,
"sourceControlListWork": [],
"transactionType": "PKG_LIST",
"triggeredFromUI": false
}

# API url

https://demo1001.myceli.com/mmmWeb/app/packageType/read

# request :

{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"transactionType":"LIST"}

# response :

{
"type": "packageTypeMaintenanceBean",
"allowMaintain": true,
"duplicationRequest": false,
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 877
},
"uiMessages": [],
"packageTypes": [
{
"id": "CONFIG",
"description": "Configuration",
"enableLoggingFlag": "Y",
"enableBackupsFlag": "Y",
"configFlag": "Y"
},
{
"id": "XACTION",
"description": "Transactional",
"enableLoggingFlag": "N",
"enableBackupsFlag": "N",
"configFlag": "N"
}
],
"transactionType": "LIST",
"userDataListWork": []
}
