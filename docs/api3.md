# to initial

https://demo1001.myceli.com/mmmWeb/app/snapshotMaint/read

# request :

{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"dataset":"XXXXXXXXXXXX","transactionType":"INIT"}

# Response :

{
"type": "snapshotMaintenanceBean",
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
"threadNumber": 819
},
"uiMessages": [],
"coalescePreconditions": "Y",
"conversionMappingsListWork": [
{
"conversionMapping": "GS_CONV",
"displayText": "gs conversion rule",
"sourceEnvironmentType": "C2M25x",
"sourceRootDataset": "ACCOUNT",
"targetEnvironmentType": "C2M25x",
"targetRootDataset": "ACCOUNT",
"sourceSnapshotProfile": "ACCT-V-FULL"
}
],
"dataset": "XXXXXXXXXXXX",
"datasetInfoListWork": [],
"environmentListWork": [
{
"environmentName": "C2MC",
"displayText": "C2M QA Instance"
},
{
"environmentName": "C2ME",
"displayText": "C2M (Source Subsetting)"
}
],
"ignoreProfileFilters": "N",
"keyValueInput": [],
"lookupFieldCompositeMap": [],
"lookupValueListWork": [],
"maxRows": 0,
"numberOfThreads": 0,
"replicateSnapshotId": [],
"replicationCount": 0,
"sampleSize": 0,
"serverList": [
"localhost.1073"
],
"targetPipelineEnvListWork": [
{
"pipelineId": "C2M-MAIN",
"pipelineEnvId": "C2M-QA",
"displayText": "C2M QA"
},
{
"pipelineId": "C2M-MAIN",
"pipelineEnvId": "CC_TEST_GS_PIPELINE",
"displayText": "pipeline for cc test"
},
{
"pipelineId": "CCS-MAIN",
"pipelineEnvId": "CCS-PRT",
"displayText": "CCS Pre-Release Testing"
},
{
"pipelineId": "CCS-MAIN",
"pipelineEnvId": "CCS-SIT",
"displayText": "CCS System Integration Testing"
},
{
"pipelineId": "MAX-MAIN",
"pipelineEnvId": "MAX-PRT",
"displayText": "Maximo PRT"
},
{
"pipelineId": "OIC-MAIN",
"pipelineEnvId": "OIC-PRT",
"displayText": "OIC PRT"
}
],
"transactionType": "INIT"
}

# show suggesting dropdown for dataset

https://demo1001.myceli.com/mmmWeb/app/snapshotMaint/autoComplete

# request

{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"autoCompleteSource":"DATASET_BY_TYPE","term":"a|Y"}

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
"threadNumber": 828
},
"uiMessages": [],
"results": [
{
"id": "A/P REQ TYPE",
"label": "A/P Request Type",
"value": "A/P Request Type"
},
{
"id": "ACCT GROUP",
"label": "Access Group",
"value": "Access Group"
},
{
"id": "ACCT MGMT GR",
"label": "Account Management Group",
"value": "Account Management Group"
},
{
"id": "ACCT REL TYP",
"label": "Account Relationship Type",
"value": "Account Relationship Type"
},
{
"id": "ADJ CAN RSN",
"label": "Adjustment Cancel Reason",
"value": "Adjustment Cancel Reason"
},
{
"id": "ADJ TYPE",
"label": "Adjustment Type",
"value": "Adjustment Type"
},
{
"id": "ADJ TYPE PRF",
"label": "Adjustment Type Profile",
"value": "Adjustment Type Profile"
},
{
"id": "ALERT TYPE",
"label": "Alert Type",
"value": "Alert Type"
},
{
"id": "ALG TYPE",
"label": "Algorithm Type",
"value": "Algorithm Type"
},
{
"id": "ALGORITHM",
"label": "Algorithm",
"value": "Algorithm"
},
{
"id": "APAY RT TYPE",
"label": "Auto Pay Route Type",
"value": "Auto Pay Route Type"
},
{
"id": "APP SCHEDULE",
"label": "Appointment Period Schedule",
"value": "Appointment Period Schedule"
},
{
"id": "APP SERVICE",
"label": "Application Service",
"value": "Application Service"
},
{
"id": "AUTOPAY SRC",
"label": "Auto Pay Source",
"value": "Auto Pay Source"
},
{
"id": "C1-ACM-ACTTY",
"label": "Activity Request Type",
"value": "Activity Request Type"
},
{
"id": "C1-APPR PROF",
"label": "Approval Profile",
"value": "Approval Profile"
},
{
"id": "D1-ACTTYPE",
"label": "Activity Type",
"value": "Activity Type"
},
{
"id": "D1-ADSTYPE",
"label": "Attribute Data Snapshot Type",
"value": "Attribute Data Snapshot Type"
},
{
"id": "D1-AGGGROUP",
"label": "Aggregation Group",
"value": "Aggregation Group"
},
{
"id": "D1-ATTRGRP",
"label": "Attribute Group",
"value": "Attribute Group"
},
{
"id": "F1-ACTNMETHD",
"label": "Action Method",
"value": "Action Method"
},
{
"id": "F1-ANALYTICS",
"label": "Analytics Table",
"value": "Analytics Table"
},
{
"id": "GL CALENDAR",
"label": "Accounting Calendar",
"value": "Accounting Calendar"
},
{
"id": "W1-ACTCAL",
"label": "Accounting Calendar (W1)",
"value": "Accounting Calendar (W1)"
},
{
"id": "W1-ACTTY",
"label": "Activity Type (W1)",
"value": "Activity Type (W1)"
},
{
"id": "W1-APVLPROF",
"label": "Approval Profile (W1)",
"value": "Approval Profile (W1)"
},
{
"id": "W1-ASSESSCLS",
"label": "Assessment Class",
"value": "Assessment Class"
},
{
"id": "W1-ASSESSGRP",
"label": "Assessment Group",
"value": "Assessment Group"
},
{
"id": "W1-ASSETTYPE",
"label": "Asset Type",
"value": "Asset Type"
}
]
}

# once we select the dataset in step 1 and to show context for 2nd step

https://demo1001.myceli.com/mmmWeb/app/snapshotMaint/read

# request

{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"dataset":"ACCT MGMT GR","transactionType":"INIT"}

# response :

{
"type": "snapshotMaintenanceBean",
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
"threadNumber": 836
},
"uiMessages": [],
"coalescePreconditions": "Y",
"conversionMappingsListWork": [
{
"conversionMapping": "GS_CONV",
"displayText": "gs conversion rule",
"sourceEnvironmentType": "C2M25x",
"sourceRootDataset": "ACCOUNT",
"targetEnvironmentType": "C2M25x",
"targetRootDataset": "ACCOUNT",
"sourceSnapshotProfile": "ACCT-V-FULL"
}
],
"dataset": "ACCT MGMT GR",
"datasetInfoListWork": [
{
"datasetCode": "ACCT MGMT GR",
"description": "Account Management Group",
"primaryTableName": "CI_ACCT_MGMT_GR",
"keyFields": [
"ACCT_MGMT_GRP_CD"
],
"tableList": [
"CI_ACCT_MGMT_GR",
"CI_ACCT_MGMT_GR_L",
"CI_ACCT_MGRP_RL"
],
"lookupFields": [
"ACCT_MGMT_GRP_CD"
],
"preconditionInfo": [],
"snapshotInfo": []
}
],
"environmentListWork": [
{
"environmentName": "C2MC",
"displayText": "C2M QA Instance"
},
{
"environmentName": "C2ME",
"displayText": "C2M (Source Subsetting)"
}
],
"ignoreProfileFilters": "N",
"keyValueInput": [],
"lookupFieldCompositeMap": [],
"lookupValueListWork": [],
"maxRows": 0,
"numberOfThreads": 0,
"replicateSnapshotId": [],
"replicationCount": 0,
"sampleSize": 0,
"serverList": [
"localhost.1073"
],
"targetPipelineEnvListWork": [
{
"pipelineId": "C2M-MAIN",
"pipelineEnvId": "C2M-QA",
"displayText": "C2M QA"
},
{
"pipelineId": "C2M-MAIN",
"pipelineEnvId": "CC_TEST_GS_PIPELINE",
"displayText": "pipeline for cc test"
},
{
"pipelineId": "CCS-MAIN",
"pipelineEnvId": "CCS-PRT",
"displayText": "CCS Pre-Release Testing"
},
{
"pipelineId": "CCS-MAIN",
"pipelineEnvId": "CCS-SIT",
"displayText": "CCS System Integration Testing"
},
{
"pipelineId": "MAX-MAIN",
"pipelineEnvId": "MAX-PRT",
"displayText": "Maximo PRT"
},
{
"pipelineId": "OIC-MAIN",
"pipelineEnvId": "OIC-PRT",
"displayText": "OIC PRT"
}
],
"transactionType": "INIT"
}

# when clicking on telescope icon to show a list of all selctable

https://demo1001.myceli.com/mmmWeb/app/snapshotMaint/read

# request :

{"sourceEnvironment":"C2MC","lookupTableName":"CI_ACCT_MGMT_GR","lookupColumnName":"ACCT_MGMT_GRP_CD","lookupFieldCompositeMap":[{"fieldName":"ACCT_MGMT_GRP_CD","fieldValue":""},{"fieldName":"","fieldValue":""},{"fieldName":"","fieldValue":""},{"fieldName":"","fieldValue":""},{}],"transactionType":"LOOKUP_LIST","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

{
"type": "snapshotMaintenanceBean",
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
"threadNumber": 862
},
"uiMessages": [],
"coalescePreconditions": "Y",
"conversionMappingsListWork": [],
"datasetInfoListWork": [],
"environmentListWork": [
{
"environmentName": "C2MC",
"displayText": "C2M QA Instance"
},
{
"environmentName": "C2ME",
"displayText": "C2M (Source Subsetting)"
}
],
"ignoreProfileFilters": "N",
"keyValueInput": [],
"lookupColumnName": "ACCT_MGMT_GRP_CD",
"lookupFieldCompositeMap": [
{
"fieldName": "ACCT_MGMT_GRP_CD",
"fieldValue": ""
},
{
"fieldName": "",
"fieldValue": ""
},
{
"fieldName": "",
"fieldValue": ""
},
{
"fieldName": "",
"fieldValue": ""
},
{}
],
"lookupTableName": "CI_ACCT_MGMT_GR",
"lookupValueListWork": [
{
"val": "KEYACCT ",
"displayText": "Key accounts"
},
{
"val": "LARGE ",
"displayText": "Large customers"
},
{
"val": "QUOTES ",
"displayText": "Energy quote team"
},
{
"val": "RISKY ",
"displayText": "Risky credit worthiness"
}
],
"maxRows": 0,
"numberOfThreads": 0,
"replicateSnapshotId": [],
"replicationCount": 0,
"sampleSize": 0,
"sourceEnvironment": "C2MC",
"targetPipelineEnvListWork": [],
"transactionType": "LOOKUP_LIST"
}

# on submit for snapshot creation

    - validate
    - write

https://demo1001.myceli.com/mmmWeb/app/snapshotMaint/validate

# request

{"packageId":"2420777297","processingOption":"R","numberOfThreads":1,"minThreads":1,"maxThreads":99,"scheduleDateTime":"2026-01-02T19:04:17.298Z","maxRows":0,"coalescePreconditions":"N","ignoreProfileFilters":"N","sourceEnvironment":"C2MC","datasetDisplay":{"id":"ACCT MGMT GR","label":"Account Management Group","value":"Account Management Group"},"dataset":"ACCT MGMT GR","keyValueInput":[{"fieldName":"ACCT_MGMT_GRP_CD","fieldValue":"KEYACCT "},{"fieldName":"","fieldValue":""},{"fieldName":"","fieldValue":""},{"fieldName":"","fieldValue":""}],"datasetInfo":{"datasetCode":"ACCT MGMT GR","description":"Account Management Group","primaryTableName":"CI_ACCT_MGMT_GR","keyFields":["ACCT_MGMT_GRP_CD"],"tableList":["CI_ACCT_MGMT_GR","CI_ACCT_MGMT_GR_L","CI_ACCT_MGRP_RL"],"lookupFields":["ACCT_MGMT_GRP_CD"],"preconditionInfo":[],"snapshotInfo":[]},"transactionType":"SNAPSHOT_MAINT","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

{
"type": "snapshotMaintenanceBean",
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
"threadNumber": 999
},
"uiMessages": [],
"coalescePreconditions": "N",
"conversionMappingsListWork": [],
"dataset": "ACCT MGMT GR",
"datasetInfo": {
"datasetCode": "ACCT MGMT GR",
"description": "Account Management Group",
"primaryTableName": "CI_ACCT_MGMT_GR",
"keyFields": [
"ACCT_MGMT_GRP_CD"
],
"tableList": [
"CI_ACCT_MGMT_GR",
"CI_ACCT_MGMT_GR_L",
"CI_ACCT_MGRP_RL"
],
"lookupFields": [
"ACCT_MGMT_GRP_CD"
],
"preconditionInfo": [],
"snapshotInfo": []
},
"datasetInfoListWork": [],
"environmentListWork": [],
"ignoreProfileFilters": "N",
"keyValueInput": [
{
"fieldName": "ACCT_MGMT_GRP_CD",
"fieldValue": "KEYACCT "
},
{
"fieldName": "",
"fieldValue": ""
},
{
"fieldName": "",
"fieldValue": ""
},
{
"fieldName": "",
"fieldValue": ""
}
],
"lookupFieldCompositeMap": [],
"lookupValueListWork": [],
"maxRows": 0,
"numberOfThreads": 1,
"packageId": "2420777297",
"processingOption": "R",
"replicateSnapshotId": [],
"replicationCount": 0,
"sampleSize": 0,
"scheduleDateTime": "2026-01-02T14:04:17.298-05:00",
"sourceEnvironment": "C2MC",
"targetPipelineEnvListWork": [],
"transactionType": "SNAPSHOT_MAINT"
}

# write / create snapshot

https://demo1001.myceli.com/mmmWeb/app/snapshotMaint/write

# request

{"packageId":"2420777297","processingOption":"R","numberOfThreads":1,"minThreads":1,"maxThreads":99,"scheduleDateTime":"2026-01-02T19:04:17.298Z","maxRows":0,"coalescePreconditions":"N","ignoreProfileFilters":"N","sourceEnvironment":"C2MC","datasetDisplay":{"id":"ACCT MGMT GR","label":"Account Management Group","value":"Account Management Group"},"dataset":"ACCT MGMT GR","keyValueInput":[{"fieldName":"ACCT_MGMT_GRP_CD","fieldValue":"KEYACCT "},{"fieldName":"","fieldValue":""},{"fieldName":"","fieldValue":""},{"fieldName":"","fieldValue":""}],"datasetInfo":{"datasetCode":"ACCT MGMT GR","description":"Account Management Group","primaryTableName":"CI_ACCT_MGMT_GR","keyFields":["ACCT_MGMT_GRP_CD"],"tableList":["CI_ACCT_MGMT_GR","CI_ACCT_MGMT_GR_L","CI_ACCT_MGRP_RL"],"lookupFields":["ACCT_MGMT_GRP_CD"],"preconditionInfo":[],"snapshotInfo":[]},"transactionType":"SNAPSHOT_MAINT","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

{
"type": "snapshotMaintenanceBean",
"allowMaintain": false,
"duplicationRequest": false,
"mainRecordKey": "2420777297",
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 863
},
"uiMessages": [],
"coalescePreconditions": "N",
"conversionMappingsListWork": [],
"dataset": "ACCT MGMT GR",
"datasetInfo": {
"datasetCode": "ACCT MGMT GR",
"description": "Account Management Group",
"primaryTableName": "CI_ACCT_MGMT_GR",
"keyFields": [
"ACCT_MGMT_GRP_CD"
],
"tableList": [
"CI_ACCT_MGMT_GR",
"CI_ACCT_MGMT_GR_L",
"CI_ACCT_MGRP_RL"
],
"lookupFields": [
"ACCT_MGMT_GRP_CD"
],
"preconditionInfo": [],
"snapshotInfo": []
},
"datasetInfoListWork": [],
"environmentListWork": [],
"ignoreProfileFilters": "N",
"keyValueInput": [
{
"fieldName": "ACCT_MGMT_GRP_CD",
"fieldValue": "KEYACCT "
},
{
"fieldName": "",
"fieldValue": ""
},
{
"fieldName": "",
"fieldValue": ""
},
{
"fieldName": "",
"fieldValue": ""
}
],
"lookupFieldCompositeMap": [],
"lookupValueListWork": [],
"maxRows": 0,
"numberOfThreads": 1,
"packageId": "2420777297",
"processingOption": "R",
"replicateSnapshotId": [],
"replicationCount": 0,
"sampleSize": 0,
"scheduleDateTime": "2026-01-02T14:04:17.298-05:00",
"sourceEnvironment": "C2MC",
"targetPipelineEnvListWork": [],
"transactionType": "SNAPSHOT_MAINT"
}

# create document

https://demo1001.myceli.com/mmmWeb/app/packageMaint/write

# payload

{"mainRecordKey":"3202000112","packages":[{"packageId":"3202000112","packageType":"CONFIG","status":"SEALED","workflowStatus":"APPROVED","requestor":"rchavan@myceli.com","creationDate":"2025-12-05T02:51:40-05:00","masterPackageId":"GS_PKG-2773248681.C2MC","description":"This is test by gs 2 C2MC","totalSnapshotItems":0,"contentType":"","allowArchive":"Y","configPackageFlag":"Y","activeWorkflowFlag":"N","allowAccess":true,"notes":[{"noteId":"1160854164","noteMessage":"Test 123456789","noteUserName":"rchavan@myceli.com","noteCreationDateFormatted":"Dec 11 2025, 08:57:38 AM","fileName":"Снимок экрана 2025-12-11 в 14.57.17.png","noteCreationDate":"2025-12-11T08:57:38-05:00"},{"noteMessage":"sdfsdf","rowAction":"A","fileName":"snapshots-2420777297 (1).csv","noteData":"data:text/csv;base64,ImluZGV4IiwiZGF0YXNldCIsImluZm9TdHJpbmciLCJzb3VyY2VFbnYiLCJkYXRhc2V0SW5mbyIsImNsZWFudXBPbmx5RmxhZyIsImNyZWF0aW9uRGF0ZUZvcm1hdHRlZCIKIiIsIkFDQ1QgTUdNVCBHUiIsIktFWUFDQ1QgICAiLCJDMk1DIiwiQWNjb3VudCBNYW5hZ2VtZW50IEdyb3VwIChBQ0NUIE1HTVQgR1IpIiwiTiIsIkphbiAyIDIwMjYsIDAyOjA2OjI2IFBNIg=="}],"versionedItems":[],"packageData":[],"allowMaintain":true,"replicationCount":0,"rowAction":"C","targetReleaseId":null}],"transactionType":"PKG_MAINT","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

{
"type": "packageMaintenanceBean",
"allowMaintain": false,
"duplicationRequest": false,
"mainRecordKey": "3202000112",
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 804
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
"packageId": "3202000112",
"packageType": "CONFIG",
"status": "SEALED",
"workflowStatus": "APPROVED",
"requestor": "rchavan@myceli.com",
"creationDate": "2025-12-05T02:51:40-05:00",
"creationDateFormatted": "Dec 5 2025, 02:51:40 AM",
"masterPackageId": "GS_PKG-2773248681.C2MC",
"description": "This is test by gs 2 C2MC",
"totalSnapshotItems": 0,
"contentType": "",
"allowArchive": "Y",
"configPackageFlag": "Y",
"activeWorkflowFlag": "N",
"allowAccess": true,
"availableActions": [],
"snapshots": [
{
"snapshotId": 860107101129467,
"dataset": "ACCT MGMT GR",
"datasetInfo": "Account Management Group (ACCT MGMT GR)",
"infoString": "LARGE ",
"sourceEnv": "C2MC",
"creationDate": "2025-12-11T08:56:04.65-05:00",
"creationDateFormatted": "Dec 11 2025, 08:56:04 AM",
"isHierarchial": false,
"isNoted": false,
"cleanupOnlyFlag": "N",
"csvHeaders": {
"entry": []
}
},
{
"snapshotId": 860224101129467,
"dataset": "ACCT MGMT GR",
"datasetInfo": "Account Management Group (ACCT MGMT GR)",
"infoString": "KEYACCT ",
"sourceEnv": "C2MC",
"creationDate": "2025-12-11T08:56:04.335-05:00",
"creationDateFormatted": "Dec 11 2025, 08:56:04 AM",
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
"logCreationDate": "2025-12-05T02:51:40-05:00",
"logCreationDateFormatted": "Dec 5 2025, 02:51:40 AM"
},
{
"logMessage": "Package Status change from PENDING to SEALED",
"logUserName": "rchavan@myceli.com",
"logSequence": 2,
"logCreationDate": "2025-12-15T11:04:37-05:00",
"logCreationDateFormatted": "Dec 15 2025, 11:04:37 AM"
},
{
"logMessage": "Workflow Status change from SUBMITTED to APPROVED",
"logUserName": "rchavan@myceli.com",
"logSequence": 3,
"logCreationDate": "2025-12-15T11:04:37-05:00",
"logCreationDateFormatted": "Dec 15 2025, 11:04:37 AM"
},
{
"logMessage": "Workflow Status change from SUBMITTED to APPROVED",
"logUserName": "rchavan@myceli.com",
"logSequence": 4,
"logCreationDate": "2025-12-26T06:06:37-05:00",
"logCreationDateFormatted": "Dec 26 2025, 06:06:37 AM"
},
{
"logMessage": "Workflow Status change from SUBMITTED to APPROVED",
"logUserName": "rchavan@myceli.com",
"logSequence": 5,
"logCreationDate": "2026-01-02T08:57:05-05:00",
"logCreationDateFormatted": "Jan 2 2026, 08:57:05 AM"
}
],
"notes": [
{
"noteId": "2821810618",
"noteMessage": "sdfsdf",
"noteUserName": "rchavan@myceli.com",
"noteCreationDateFormatted": "Jan 6 2026, 01:40:01 AM",
"fileName": "snapshots-2420777297 (1).csv",
"noteCreationDate": "2026-01-06T01:40:01.812-05:00"
},
{
"noteId": "1160854164",
"noteMessage": "Test 123456789",
"noteUserName": "rchavan@myceli.com",
"noteCreationDateFormatted": "Dec 11 2025, 08:57:38 AM",
"fileName": "Снимок экрана 2025-12-11 в 14.57.17.png",
"noteCreationDate": "2025-12-11T08:57:38-05:00"
}
],
"versionedItems": [],
"migrationRequests": [
{
"requestId": "1600011315",
"requestor": "RCHAVAN@MYCELI.COM",
"targetDefinition": "C2M-QA",
"workflowStatus": "APPROVED",
"workflowType": "DEFAULT",
"creationDateFormatted": "Jan 2 2026, 05:55:10 AM",
"creationDate": "2026-01-02T05:55:10-05:00",
"targetDefinitionDisplay": "C2M QA",
"valStatusDisplay": "N/A",
"valDateFormatted": "Jan 2 2026, 05:55:10 AM",
"workflowLogs": [
{
"logMessage": "Workflow Status change from SUBMITTED to APPROVED -- \nI am approving it",
"logUserName": "rchavan@myceli.com",
"logSequence": 3,
"logCreationDate": "2026-01-02T08:57:05-05:00",
"logCreationDateFormatted": "Jan 2 2026, 08:57:05 AM",
"role": "MIG-APPR-DFLT",
"roleDisplayText": "Migration Approver (Default)"
},
{
"logMessage": "Workflow Status change from to SUBMITTED -- \ntesting....",
"logUserName": "rchavan@myceli.com",
"logSequence": 1,
"logCreationDate": "2026-01-02T05:55:11-05:00",
"logCreationDateFormatted": "Jan 2 2026, 05:55:11 AM",
"role": "PACKAGE-MAINT",
"roleDisplayText": "Package Maintenance"
}
]
},
{
"requestId": "1099546294",
"requestor": "RCHAVAN@MYCELI.COM",
"targetDefinition": "C2M-QA",
"workflowStatus": "APPROVED",
"workflowType": "DEFAULT",
"creationDateFormatted": "Dec 20 2025, 11:47:44 AM",
"creationDate": "2025-12-20T11:47:44-05:00",
"targetDefinitionDisplay": "C2M QA",
"valStatus": "V",
"valStatusDisplay": "Validated",
"valDateFormatted": "Dec 20 2025, 11:58:44 AM",
"valRemarks": "{\"targets\":[{\"target\":\"C2MC\",\"remarks\":[]}]}",
"workflowLogs": [
{
"logMessage": "Workflow Status change from SUBMITTED to APPROVED -- \ntttt",
"logUserName": "rchavan@myceli.com",
"logSequence": 3,
"logCreationDate": "2025-12-26T06:06:37-05:00",
"logCreationDateFormatted": "Dec 26 2025, 06:06:37 AM",
"role": "MIG-APPR-DFLT",
"roleDisplayText": "Migration Approver (Default)"
},
{
"logMessage": "Workflow Status change from to SUBMITTED -- \ntest",
"logUserName": "rchavan@myceli.com",
"logSequence": 1,
"logCreationDate": "2025-12-20T11:47:44-05:00",
"logCreationDateFormatted": "Dec 20 2025, 11:47:44 AM",
"role": "PACKAGE-MAINT",
"roleDisplayText": "Package Maintenance"
}
]
},
{
"requestId": "2614875418",
"requestor": "RCHAVAN@MYCELI.COM",
"targetDefinition": "C2M-QA",
"workflowStatus": "APPROVED",
"workflowType": "DEFAULT",
"creationDateFormatted": "Dec 15 2025, 11:02:58 AM",
"creationDate": "2025-12-15T11:02:58-05:00",
"targetDefinitionDisplay": "C2M QA",
"valStatus": "V",
"valStatusDisplay": "Validated",
"valDateFormatted": "Dec 15 2025, 02:51:53 PM",
"valRemarks": "{\"targets\":[{\"target\":\"C2MC\",\"remarks\":[]}]}",
"workflowLogs": [
{
"logMessage": "Workflow Status change from SUBMITTED to APPROVED -- \ntest1",
"logUserName": "rchavan@myceli.com",
"logSequence": 3,
"logCreationDate": "2025-12-15T11:04:37-05:00",
"logCreationDateFormatted": "Dec 15 2025, 11:04:37 AM",
"role": "MIG-APPR-DFLT",
"roleDisplayText": "Migration Approver (Default)"
},
{
"logMessage": "Workflow Status change from to SUBMITTED -- \n31312312321",
"logUserName": "rchavan@myceli.com",
"logSequence": 1,
"logCreationDate": "2025-12-15T11:02:58-05:00",
"logCreationDateFormatted": "Dec 15 2025, 11:02:58 AM",
"role": "PACKAGE-MAINT",
"roleDisplayText": "Package Maintenance"
}
]
}
],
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
"relatedReleases": [
{
"releaseId": "3109999012",
"externalReleaseId": "RESTORE.2773248681.C2M-QA",
"pipelineInfoString": "C2M-MAIN - C2M-QA: C2M QA",
"colorPref": "#000000"
}
]
}
],
"snapshotMaxResults": 300,
"snapshotTotalResults": 2,
"sourceControlListWork": [],
"transactionType": "PKG_MAINT",
"triggeredFromUI": true
}

# clone package

https://demo1001.myceli.com/mmmWeb/app/packageMaint/write

# payload

{"mainRecordKey":"1717924094","packages":[{"packageId":"1717924094","packageType":"CONFIG","status":"SEALED","workflowStatus":"SUBMITTED","requestor":"rchavan@myceli.com","creationDate":"2025-12-04T06:50:42-05:00","masterPackageId":"DUMMY-PKG","description":"DUMMY-PKG DESC","totalSnapshotItems":0,"contentType":"","allowArchive":"Y","configPackageFlag":"Y","activeWorkflowFlag":"Y","allowAccess":true,"notes":[{"noteId":"3040132638","noteMessage":"New 33","noteUserName":"rchavan@myceli.com","noteCreationDateFormatted":"Jan 6 2026, 02:13:43 AM","fileName":"tenant_tools_rows.json","noteCreationDate":"2026-01-06T02:13:43-05:00"},{"noteId":"2914877338","noteMessage":"new notttt","noteUserName":"rchavan@myceli.com","noteCreationDateFormatted":"Jan 6 2026, 02:09:37 AM","fileName":"snapshots-2420777297 (1).csv","noteCreationDate":"2026-01-06T02:09:37-05:00"}],"versionedItems":[],"packageData":[],"allowMaintain":true,"replicationCount":0,"cloneExternalPackageId":"GSTEST_CLONE","rowAction":"C","targetReleaseId":null}],"transactionType":"CLONE","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"OIC_V3"}}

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
"threadNumber": 814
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
"creationDate": "2026-01-06T11:54:14.065-05:00",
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
"logs": [],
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
"transactionType": "PKG_MAINT",
"triggeredFromUI": true
}
