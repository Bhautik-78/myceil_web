# snapshot init api POST

https://demo1001.myceli.com/mmmWeb/app/snapshotMaint/read

# input

{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"dataset":"XXXXXXXXXXXX","transactionType":"INIT"}

# Response

```JSON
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
"threadNumber": 834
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
```

# dataset autocomplete

https://demo1001.myceli.com/mmmWeb/app/snapshotMaint/autoComplete

# input

{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"autoCompleteSource":"DATASET_BY_TYPE","term":"acco|Y"}

# Response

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
"threadNumber": 839
},
"uiMessages": [],
"results": [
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
"id": "GL CALENDAR",
"label": "Accounting Calendar",
"value": "Accounting Calendar"
},
{
"id": "W1-ACTCAL",
"label": "Accounting Calendar (W1)",
"value": "Accounting Calendar (W1)"
}
]
}

# on datasource selection

https://demo1001.myceli.com/mmmWeb/app/snapshotMaint/read

# input

{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"dataset":"ACCT MGMT GR","transactionType":"INIT"}

# response

```JSON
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
        "threadNumber": 892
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
```

on telescope click
