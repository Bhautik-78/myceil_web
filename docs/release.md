# read list of releases

# API URL

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/read

# payload

{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"pipelineIdFilter":"C2M-MAIN","pipelineMaxReleaseDisplayFilter":10}

# response

```JSON
{
    "type": "releaseMaintenanceBean",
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
        "threadNumber": 873
    },
    "uiMessages": [],
    "allowVerify": false,
    "buildEnabled": false,
    "buildEnvironmentListWork": [],
    "compareLogs": [],
    "currentPipelineBean": {
        "id": "C2M-MAIN",
        "displayText": "C2M Main",
        "colorPref": "#000000"
    },
    "deferAutoDeployOnBuild": false,
    "environmentListWork": [],
    "numberOfThreads": 0,
    "pipelineIdFilter": "C2M-MAIN",
    "pipelineMaxReleaseDisplayFilter": 10,
    "pullPackageOption": "A",
    "releases": [],
    "stopOnErrorFlag": false,
    "streamListWork": [
        {
            "streamId": "CC_TEST_GS_PIPELINE",
            "displayText": "pipeline for cc test",
            "predecessorStream": "C2M-QA",
            "projectStreamId": "C2M-MAIN",
            "conflictReview": false,
            "infoString": "C2M-MAIN - pipeline for cc test",
            "releases": [
                {
                    "releaseId": "1134967784",
                    "masterReleaseId": "DEMO-REL",
                    "status": "PENDING",
                    "creationDateFormatted": "Dec 23 2025, 10:59:36 PM",
                    "description": "DEMO-REL Desc",
                    "buildLogExists": false,
                    "deploymentToStreamEligible": false,
                    "productionTarget": false,
                    "verifiedPackageCount": 0,
                    "totalPackageCount": 2,
                    "errPackageCount": 0,
                    "packages": [
                        {
                            "packageId": "7439852465",
                            "packageStatus": "DEPLOYED",
                            "packageRequestor": "rchavan@myceli.com",
                            "masterPackageId": "PKG_001_TEST",
                            "snapshotCount": 0,
                            "verifiedFlag": "N",
                            "isProposedOnly": "N",
                            "deploymentEligible": false,
                            "verificationEligible": false,
                            "errorStatus": false,
                            "sequence": 10
                        },
                        {
                            "packageId": "1328405376",
                            "packageStatus": "DEPLOYED",
                            "packageRequestor": "ZenOpsDemo4@myceli.com",
                            "masterPackageId": "ATCO_ME_TEST",
                            "snapshotCount": 0,
                            "verifiedFlag": "N",
                            "isProposedOnly": "N",
                            "deploymentEligible": false,
                            "verificationEligible": false,
                            "errorStatus": false,
                            "sequence": 10
                        }
                    ],
                    "logGroups": [],
                    "builds": [],
                    "warnings": [],
                    "schedule": [],
                    "compareJobs": [],
                    "restoreReleases": []
                }
            ]
        },
        {
            "streamId": "C2M-QA",
            "displayText": "C2M QA",
            "projectStreamId": "C2M-MAIN",
            "conflictReview": false,
            "infoString": "C2M-MAIN - C2M QA",
            "releases": [
                {
                    "releaseId": "2773248681",
                    "masterReleaseId": "GS_PKG_RELEASE",
                    "status": "DEPLOYED",
                    "creationDateFormatted": "Dec 5 2025, 02:11:24 AM",
                    "description": "Release created by gswami",
                    "buildLogExists": false,
                    "deploymentToStreamEligible": false,
                    "productionTarget": false,
                    "verifiedPackageCount": 0,
                    "totalPackageCount": 2,
                    "errPackageCount": 0,
                    "packages": [
                        {
                            "packageId": "7439852465",
                            "packageStatus": "DEPLOYED",
                            "packageRequestor": "rchavan@myceli.com",
                            "masterPackageId": "PKG_001_TEST",
                            "snapshotCount": 0,
                            "verifiedFlag": "N",
                            "isProposedOnly": "N",
                            "deploymentEligible": false,
                            "verificationEligible": false,
                            "errorStatus": false,
                            "sequence": 10
                        },
                        {
                            "packageId": "1634771774",
                            "packageStatus": "DEPLOYED",
                            "packageRequestor": "rchavan@myceli.com",
                            "masterPackageId": "GS_PKG",
                            "snapshotCount": 0,
                            "verifiedFlag": "N",
                            "isProposedOnly": "N",
                            "deploymentEligible": false,
                            "verificationEligible": false,
                            "errorStatus": false,
                            "sequence": 10
                        }
                    ],
                    "logGroups": [],
                    "builds": [],
                    "warnings": [],
                    "schedule": [
                        {
                            "targetDefinition": "C2M-QA",
                            "scheduleDateTime": "2025-12-05T02:52:49-05:00",
                            "scheduleDateInput": "2025-12-05",
                            "actualDateTime": "2025-12-23T23:17:28-05:00",
                            "actualUserId": "rchavan@myceli.com"
                        }
                    ],
                    "compareJobs": [],
                    "restoreReleases": []
                },
                {
                    "releaseId": "2684752381",
                    "masterReleaseId": "DUMMY-PKG-RELEASE",
                    "status": "PENDING",
                    "creationDateFormatted": "Dec 5 2025, 02:05:25 AM",
                    "description": "DUMMY-PKG-RELEASE desc",
                    "buildLogExists": false,
                    "deploymentToStreamEligible": false,
                    "productionTarget": false,
                    "verifiedPackageCount": 0,
                    "totalPackageCount": 2,
                    "errPackageCount": 0,
                    "packages": [
                        {
                            "packageId": "1634771774",
                            "packageStatus": "DEPLOYED",
                            "packageRequestor": "rchavan@myceli.com",
                            "masterPackageId": "GS_PKG",
                            "snapshotCount": 0,
                            "verifiedFlag": "N",
                            "isProposedOnly": "N",
                            "deploymentEligible": false,
                            "verificationEligible": false,
                            "errorStatus": false,
                            "sequence": 10
                        },
                        {
                            "packageId": "7439852465",
                            "packageStatus": "DEPLOYED",
                            "packageRequestor": "rchavan@myceli.com",
                            "masterPackageId": "PKG_001_TEST",
                            "snapshotCount": 0,
                            "verifiedFlag": "N",
                            "isProposedOnly": "N",
                            "deploymentEligible": false,
                            "verificationEligible": false,
                            "errorStatus": false,
                            "sequence": 10
                        }
                    ],
                    "logGroups": [],
                    "builds": [],
                    "warnings": [],
                    "schedule": [],
                    "compareJobs": [],
                    "restoreReleases": []
                }
            ]
        }
    ],
    "synchronousBuildRequest": false,
    "transactionType": "REL_LIST",
    "userFunctions": []
}
```

# release details

# API URL

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/read

# paylod

{"mainRecordKey":"1134967784","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

```json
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
    "threadNumber": 839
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
  "userFunctions": ["DEPLOY", "COMPARE", "CODEGEN"]
}
```

# response of another release id

```json
{
  "type": "releaseMaintenanceBean",
  "allowMaintain": true,
  "duplicationRequest": false,
  "mainRecordKey": "2773248681",
  "requestContext": {
    "batch": false,
    "batchJobId": "",
    "batchJobTotalThreads": 0,
    "batchJobType": "",
    "contextUser": "rchavan@myceli.com",
    "debugMode": false,
    "environmentTypeMode": "C2M25x",
    "threadNumber": 831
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
      "releaseId": "2773248681",
      "masterReleaseId": "GS_PKG_RELEASE",
      "status": "DEPLOYED",
      "creationDate": "2025-12-05T02:11:24-05:00",
      "creationDateFormatted": "Dec 5 2025, 02:11:24 AM",
      "description": "Release created by gswami",
      "requestor": "rchavan@myceli.com",
      "streamId": "C2M-QA",
      "buildLogExists": false,
      "deploymentToStreamEligible": true,
      "productionTarget": false,
      "verifiedPackageCount": 0,
      "totalPackageCount": 0,
      "errPackageCount": 0,
      "pipelineInfoString": "C2M-MAIN - C2M-QA (C2M QA)",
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
          "deploymentEligible": true,
          "verificationEligible": true,
          "validationStatus": "Not Requested",
          "deployDate": "2025-12-23T23:17:28-05:00",
          "deployUser": "rchavan@myceli.com",
          "deployMessage": "Success",
          "deployDateFormatted": "Dec 23 2025, 11:17:28 PM",
          "errorStatus": false,
          "sequence": 1
        },
        {
          "packageId": "1634771774",
          "packageDescription": "This is test by gs 2",
          "packageStatus": "DEPLOYED",
          "packageRequestor": "rchavan@myceli.com",
          "masterPackageId": "GS_PKG",
          "snapshotCount": 0,
          "contentType": "[C2M25x]",
          "infoString": "GS_PKG(DEPLOYED).............. []",
          "verifiedFlag": "N",
          "isProposedOnly": "N",
          "deploymentEligible": true,
          "verificationEligible": true,
          "validationStatus": "Not Requested",
          "deployDate": "2025-12-23T23:17:28-05:00",
          "deployUser": "rchavan@myceli.com",
          "deployMessage": "Success",
          "deployDateFormatted": "Dec 23 2025, 11:17:28 PM",
          "errorStatus": false,
          "sequence": 1
        }
      ],
      "logGroups": [
        {
          "opened": true,
          "groupName": "December 5, 2025",
          "logs": [
            {
              "logMessage": "Package 'GS_PKG' has been added to this release.",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 1,
              "logCreationDate": "2025-12-05T02:17:44-05:00",
              "logCreationDateFormatted": "02:17:44 AM",
              "logType": "Package Addition",
              "logEntity": "CONVERTED"
            },
            {
              "logMessage": "Package 'GS_PKG' has been added to this release.",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 2,
              "logCreationDate": "2025-12-05T02:23:36-05:00",
              "logCreationDateFormatted": "02:23:36 AM",
              "logType": "Package Addition",
              "logEntity": "CONVERTED"
            },
            {
              "logMessage": "Package 'GS_PKG' has been added to this release.",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 3,
              "logCreationDate": "2025-12-05T02:24:03-05:00",
              "logCreationDateFormatted": "02:24:03 AM",
              "logType": "Package Addition",
              "logEntity": "CONVERTED"
            },
            {
              "logMessage": "Package 'GS_PKG' has been added to this release.",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 4,
              "logCreationDate": "2025-12-05T02:26:22-05:00",
              "logCreationDateFormatted": "02:26:22 AM",
              "logType": "Package Addition",
              "logEntity": "GS_PKG"
            },
            {
              "logMessage": "Package 'GS_PKG' has been added to this release.",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 5,
              "logCreationDate": "2025-12-05T02:29:51-05:00",
              "logCreationDateFormatted": "02:29:51 AM",
              "logType": "Package Addition",
              "logEntity": "GS_PKG"
            },
            {
              "logMessage": "Package 'GS_PKG' has been added to this release.",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 6,
              "logCreationDate": "2025-12-05T02:30:14-05:00",
              "logCreationDateFormatted": "02:30:14 AM",
              "logType": "Package Addition",
              "logEntity": "GS_PKG"
            },
            {
              "logMessage": "Package 'PKG_001_TEST' has been added to this release.",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 7,
              "logCreationDate": "2025-12-05T02:31:36-05:00",
              "logCreationDateFormatted": "02:31:36 AM",
              "logType": "Package Addition",
              "logEntity": "PKG_001_TEST"
            },
            {
              "logMessage": "Package 'PKG_001_TEST' has been removed from this release.",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 8,
              "logCreationDate": "2025-12-05T02:32:40-05:00",
              "logCreationDateFormatted": "02:32:40 AM",
              "logType": "Package Removal",
              "logEntity": "PKG_001_TEST"
            },
            {
              "logMessage": "Package 'GS_PKG' has been added to this release.",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 9,
              "logCreationDate": "2025-12-05T02:32:40-05:00",
              "logCreationDateFormatted": "02:32:40 AM",
              "logType": "Package Addition",
              "logEntity": "GS_PKG"
            },
            {
              "logMessage": "Package 'PKG_001_TEST' has been added to this release.",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 10,
              "logCreationDate": "2025-12-05T02:36:26-05:00",
              "logCreationDateFormatted": "02:36:26 AM",
              "logType": "Package Addition",
              "logEntity": "PKG_001_TEST"
            },
            {
              "logMessage": "Creating Restore Release for stream C2M-QA ",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 11,
              "logCreationDate": "2025-12-05T02:51:39-05:00",
              "logCreationDateFormatted": "02:51:39 AM",
              "logType": "Restore Release Creation",
              "logEntity": "GS_PKG_RELEASE"
            },
            {
              "logMessage": "Creating master-restore package for Release Id: 3109999012",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 12,
              "logCreationDate": "2025-12-05T02:51:39-05:00",
              "logCreationDateFormatted": "02:51:39 AM",
              "logType": "Restore Release Creation",
              "logEntity": "GS_PKG_RELEASE"
            },
            {
              "logMessage": "Error Invoking Integrations: Error unmarshaling return; nested exception is: \n\tjava.io.WriteAbortedException: writing aborted; java.io.NotSerializableException: org.glassfish.json.JsonLocationImpl",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 13,
              "logCreationDate": "2025-12-05T02:51:41-05:00",
              "logCreationDateFormatted": "02:51:41 AM",
              "logType": "Integration Error",
              "logEntity": "N/A"
            },
            {
              "logMessage": "PREM TYPE {PREM_TYPE_CD=APT     } successful deployment from C2MC to C2MC",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 14,
              "logCreationDate": "2025-12-05T02:52:47-05:00",
              "logCreationDateFormatted": "02:52:47 AM",
              "logType": "CONVERTED",
              "logEntity": "CONVERTED"
            },
            {
              "logMessage": "ACCT MGMT GR {ACCT_MGMT_GRP_CD=KEYACCT   } successful deployment from C2MC to C2MC",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 15,
              "logCreationDate": "2025-12-05T02:52:48-05:00",
              "logCreationDateFormatted": "02:52:48 AM",
              "logType": "CONVERTED",
              "logEntity": "CONVERTED"
            },
            {
              "logMessage": "ACCT MGMT GR {ACCT_MGMT_GRP_CD=LARGE     } successful deployment from C2MC to C2MC",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 16,
              "logCreationDate": "2025-12-05T02:52:49-05:00",
              "logCreationDateFormatted": "02:52:49 AM",
              "logType": "CONVERTED",
              "logEntity": "CONVERTED"
            }
          ]
        },
        {
          "opened": true,
          "groupName": "December 23, 2025",
          "logs": [
            {
              "logMessage": "PREM TYPE {PREM_TYPE_CD=APT     } successful deployment from C2MC to C2MC",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 17,
              "logCreationDate": "2025-12-23T23:17:26-05:00",
              "logCreationDateFormatted": "11:17:26 PM",
              "logType": "CONVERTED",
              "logEntity": "CONVERTED"
            },
            {
              "logMessage": "ACCT MGMT GR {ACCT_MGMT_GRP_CD=KEYACCT   } successful deployment from C2MC to C2MC",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 18,
              "logCreationDate": "2025-12-23T23:17:28-05:00",
              "logCreationDateFormatted": "11:17:28 PM",
              "logType": "CONVERTED",
              "logEntity": "CONVERTED"
            },
            {
              "logMessage": "ACCT MGMT GR {ACCT_MGMT_GRP_CD=LARGE     } successful deployment from C2MC to C2MC",
              "logUserName": "rchavan@myceli.com",
              "logSequence": 19,
              "logCreationDate": "2025-12-23T23:17:28-05:00",
              "logCreationDateFormatted": "11:17:28 PM",
              "logType": "CONVERTED",
              "logEntity": "CONVERTED"
            }
          ]
        }
      ],
      "builds": [],
      "warnings": [
        {
          "infoString": "All packages in this release must be marked as 'Verified' in the predecessor work stream 'CC_TEST_GS_PIPELINE' for External Package ID: PKG_001_TEST",
          "entityId": "Package ID: 7439852465"
        },
        {
          "infoString": "All packages in this release must be marked as 'Verified' in the predecessor work stream 'CC_TEST_GS_PIPELINE' for External Package ID: GS_PKG",
          "entityId": "Package ID: 1634771774"
        }
      ],
      "schedule": [
        {
          "targetDefinition": "C2M-QA",
          "scheduleDateTime": "2025-12-05T02:52:49-05:00",
          "scheduleDateInput": "2025-12-05",
          "actualDateTime": "2025-12-23T23:17:28-05:00",
          "actualUserId": "rchavan@myceli.com"
        }
      ],
      "compareJobs": [
        {
          "batchJobId": "0038441770",
          "compareTarget": "C2MC",
          "dateCompared": "Dec 5 2025, 02:37:30 AM",
          "packageId": "NO_PACKAGE"
        },
        {
          "batchJobId": "0037694780",
          "compareTarget": "C2ME",
          "dateCompared": "Dec 5 2025, 02:37:37 AM",
          "packageId": "NO_PACKAGE"
        },
        {
          "batchJobId": "0036965210",
          "compareTarget": "C2ME",
          "dateCompared": "Dec 5 2025, 02:37:37 AM",
          "packageId": "NO_PACKAGE"
        }
      ],
      "restoreReleases": [
        {
          "releaseId": "3109999012",
          "masterReleaseId": "RESTORE.2773248681.C2M-QA",
          "description": "RESTORE.2773248681.C2M-QA. Created for GS_PKG_RELEASE"
        }
      ],
      "reconciliations": [
        {
          "reconId": "1266973894",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "PREM TYPE",
          "table": "CI_PREM_TYPE",
          "formattedDate": "Dec 23 2025, 11:17:17 PM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 2,
          "addedString": [],
          "updatedString": [
            {
              "isSelected": "N",
              "infoString": "PREM_TYPE_CD=APT     "
            }
          ]
        },
        {
          "reconId": "1266973894",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "PREM TYPE",
          "table": "CI_PREM_TYPE_L",
          "formattedDate": "Dec 23 2025, 11:17:17 PM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 2,
          "addedString": [],
          "updatedString": [
            {
              "isSelected": "N",
              "infoString": "LANGUAGE_CD=ENG, PREM_TYPE_CD=APT     "
            }
          ]
        },
        {
          "reconId": "1266973894",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "ACCT MGMT GR",
          "table": "CI_ACCT_MGMT_GR",
          "formattedDate": "Dec 23 2025, 11:17:17 PM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 4,
          "addedString": [],
          "updatedString": [
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     "
            }
          ]
        },
        {
          "reconId": "1266973894",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "ACCT MGMT GR",
          "table": "CI_ACCT_MGMT_GR_L",
          "formattedDate": "Dec 23 2025, 11:17:17 PM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 4,
          "addedString": [],
          "updatedString": [
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , LANGUAGE_CD=ENG"
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , LANGUAGE_CD=ENG"
            }
          ]
        },
        {
          "reconId": "1266973894",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "ACCT MGMT GR",
          "table": "CI_ACCT_MGRP_RL",
          "formattedDate": "Dec 23 2025, 11:17:17 PM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 20,
          "addedString": [],
          "updatedString": [
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , TD_TYPE_CD=REVDEP  "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , TD_TYPE_CD=TD-CCCB "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , TD_TYPE_CD=TD-NCDEX"
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , TD_TYPE_CD=TD-SEVT "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , TD_TYPE_CD=TD-WOEVT"
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , TD_TYPE_CD=TD-CEVT "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , TD_TYPE_CD=TD-NCDEX"
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , TD_TYPE_CD=TD-PYERR"
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , TD_TYPE_CD=TD-SEVT "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , TD_TYPE_CD=TD-WOEVT"
            }
          ]
        },
        {
          "reconId": "3583836112",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "PREM TYPE",
          "table": "CI_PREM_TYPE",
          "formattedDate": "Dec 5 2025, 02:52:43 AM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 2,
          "addedString": [],
          "updatedString": [
            {
              "isSelected": "N",
              "infoString": "PREM_TYPE_CD=APT     "
            }
          ]
        },
        {
          "reconId": "3583836112",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "PREM TYPE",
          "table": "CI_PREM_TYPE_L",
          "formattedDate": "Dec 5 2025, 02:52:43 AM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 2,
          "addedString": [],
          "updatedString": [
            {
              "isSelected": "N",
              "infoString": "LANGUAGE_CD=ENG, PREM_TYPE_CD=APT     "
            }
          ]
        },
        {
          "reconId": "3583836112",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "ACCT MGMT GR",
          "table": "CI_ACCT_MGMT_GR",
          "formattedDate": "Dec 5 2025, 02:52:43 AM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 4,
          "addedString": [],
          "updatedString": [
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     "
            }
          ]
        },
        {
          "reconId": "3583836112",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "ACCT MGMT GR",
          "table": "CI_ACCT_MGMT_GR_L",
          "formattedDate": "Dec 5 2025, 02:52:43 AM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 4,
          "addedString": [],
          "updatedString": [
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , LANGUAGE_CD=ENG"
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , LANGUAGE_CD=ENG"
            }
          ]
        },
        {
          "reconId": "3583836112",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "ACCT MGMT GR",
          "table": "CI_ACCT_MGRP_RL",
          "formattedDate": "Dec 5 2025, 02:52:43 AM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 20,
          "addedString": [],
          "updatedString": [
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , TD_TYPE_CD=REVDEP  "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , TD_TYPE_CD=TD-CCCB "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , TD_TYPE_CD=TD-NCDEX"
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , TD_TYPE_CD=TD-SEVT "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=KEYACCT   , TD_TYPE_CD=TD-WOEVT"
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , TD_TYPE_CD=TD-CEVT "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , TD_TYPE_CD=TD-NCDEX"
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , TD_TYPE_CD=TD-PYERR"
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , TD_TYPE_CD=TD-SEVT "
            },
            {
              "isSelected": "N",
              "infoString": "ACCT_MGMT_GRP_CD=LARGE     , TD_TYPE_CD=TD-WOEVT"
            }
          ]
        },
        {
          "reconId": "3004519402",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "ACCT MGMT GR",
          "table": "CI_ACCT_MGMT_GR",
          "formattedDate": "Dec 5 2025, 02:41:31 AM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 2,
          "addedString": [],
          "updatedString": [],
          "deletedString": []
        },
        {
          "reconId": "3004519402",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "ACCT MGMT GR",
          "table": "CI_ACCT_MGRP_RL",
          "formattedDate": "Dec 5 2025, 02:41:31 AM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 10,
          "addedString": [],
          "updatedString": [],
          "deletedString": []
        },
        {
          "reconId": "3004519402",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "ACCT MGMT GR",
          "table": "CI_ACCT_MGMT_GR_L",
          "formattedDate": "Dec 5 2025, 02:41:31 AM",
          "processed": 0,
          "added": 0,
          "updated": 0,
          "deleted": 0,
          "matched": 2,
          "addedString": [],
          "updatedString": [],
          "deletedString": []
        },
        {
          "reconId": "3004519402",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "PREM TYPE",
          "table": "CI_PREM_TYPE",
          "formattedDate": "Dec 5 2025, 02:41:31 AM",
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
          "reconId": "3004519402",
          "sequence": 0,
          "threadNumber": 0,
          "target": "C2MC",
          "dataset": "PREM TYPE",
          "table": "CI_PREM_TYPE_L",
          "formattedDate": "Dec 5 2025, 02:41:31 AM",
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
          "reconId": "3004519402",
          "status": "Complete",
          "target": "C2MC",
          "formattedDate": "Dec 5 2025, 02:41:31 AM",
          "deltas": 0,
          "missingSource": 0,
          "missingTarget": 0,
          "batchJobId": "0038441770"
        },
        {
          "reconId": "2904046302",
          "status": "Complete",
          "target": "C2ME",
          "formattedDate": "Dec 5 2025, 02:41:31 AM",
          "deltas": 0,
          "missingSource": 0,
          "missingTarget": 0,
          "batchJobId": "0037694780"
        },
        {
          "reconId": "2824518202",
          "status": "Complete",
          "target": "C2ME",
          "formattedDate": "Dec 5 2025, 02:41:31 AM",
          "deltas": 0,
          "missingSource": 0,
          "missingTarget": 0,
          "batchJobId": "0036965210"
        }
      ],
      "compareChartData": [
        {
          "d": "2025-12-04 08:05:24.0",
          "t": "Missing Source",
          "c": 0
        },
        {
          "d": "2025-12-04 08:05:24.0",
          "t": "Delta",
          "c": 0
        },
        {
          "d": "2025-12-04 08:05:24.0",
          "t": "Missing Target",
          "c": 0
        },
        {
          "d": "2025-12-05 02:41:31.0",
          "t": "Missing Source",
          "c": 0
        },
        {
          "d": "2025-12-05 02:41:31.0",
          "t": "Delta",
          "c": 0
        },
        {
          "d": "2025-12-05 02:41:31.0",
          "t": "Missing Target",
          "c": 0
        },
        {
          "d": "2025-12-29 00:23:03.0",
          "t": "Delta",
          "c": 0
        },
        {
          "d": "2025-12-29 00:23:03.0",
          "t": "Missing Source",
          "c": 0
        },
        {
          "d": "2025-12-29 00:23:03.0",
          "t": "Missing Target",
          "c": 0
        },
        {
          "d": "2026-01-09 14:16:30.0",
          "t": "Delta",
          "c": 0
        },
        {
          "d": "2026-01-09 14:16:30.0",
          "t": "Missing Source",
          "c": 0
        },
        {
          "d": "2026-01-09 14:16:30.0",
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
  "userFunctions": ["DEPLOY", "COMPARE", "CODEGEN"]
}
```

# release search

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/search

# payload

{"packageSearchJson":"{\"requestor\":{\"label\":\"Requestor\",\"visible\":\"Y\",\"searchValue\":\"s\"},\"packageName\":{\"label\":\"Package Name\",\"visible\":\"Y\",\"searchValue\":\"a\"},\"description\":{\"label\":\"Description\",\"visible\":\"Y\",\"searchValue\":\"gs\"},\"status\":{\"label\":\"Status\",\"visible\":\"Y\",\"domainValues\":[{\"dn\":\"Archived\",\"dv\":\"ARCHIVED\",\"$$hashKey\":\"object:2407\"},{\"dn\":\"Built\",\"dv\":\"BUILT\",\"$$hashKey\":\"object:2408\"},{\"dn\":\"Deployed\",\"dv\":\"DEPLOYED\",\"$$hashKey\":\"object:2409\"},{\"dn\":\"Error\",\"dv\":\"ERROR\",\"$$hashKey\":\"object:2410\"},{\"dn\":\"Sealed\",\"dv\":\"SEALED\",\"$$hashKey\":\"object:2412\"},{\"dn\":\"Pending\",\"dv\":\"PENDING\",\"$$hashKey\":\"object:2411\"}],\"searchValue\":\"PENDING\"},\"config\":{\"label\":\"Config Packages?\",\"visible\":\"Y\",\"domainValues\":[{\"dn\":\"No\",\"dv\":\"N\",\"$$hashKey\":\"object:2413\"},{\"dn\":\"Yes\",\"dv\":\"Y\",\"$$hashKey\":\"object:2414\"}],\"searchValue\":\"Y\"},\"creation\":{\"label\":\"Creation Date\",\"visible\":\"Y\",\"searchValue\":\"D1\",\"domainValues\":[{\"dn\":\"Today\",\"dv\":\"D1\",\"$$hashKey\":\"object:2419\"},{\"dn\":\"This Week\",\"dv\":\"D2\",\"$$hashKey\":\"object:2417\"},{\"dn\":\"This Month\",\"dv\":\"D3\",\"$$hashKey\":\"object:2416\"},{\"dn\":\"This Year\",\"dv\":\"D4\",\"$$hashKey\":\"object:2418\"},{\"dn\":\"All\",\"dv\":\"D5\",\"$$hashKey\":\"object:2415\"}]},\"releaseName\":{\"label\":\"Release Name\",\"visible\":\"Y\",\"searchValue\":\"aaa\"},\"releaseId\":{\"label\":\"Release Id\",\"visible\":\"Y\",\"searchValue\":\"qqq\"},\"pipelineBranch\":{\"label\":\"Pipeline Environment\",\"visible\":\"Y\",\"searchValue\":\"www\"}}","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# payload 2 when we put value in one filter only

{"packageSearchJson":"{\"requestor\":{\"label\":\"Requestor\",\"visible\":\"N\"},\"packageName\":{\"label\":\"Package Name\",\"visible\":\"Y\",\"searchValue\":\"gs\"},\"description\":{\"label\":\"Description\",\"visible\":\"N\"},\"status\":{\"label\":\"Status\",\"visible\":\"N\",\"domainValues\":[{\"dn\":\"Archived\",\"dv\":\"ARCHIVED\",\"$$hashKey\":\"object:2543\"},{\"dn\":\"Built\",\"dv\":\"BUILT\",\"$$hashKey\":\"object:2544\"},{\"dn\":\"Deployed\",\"dv\":\"DEPLOYED\",\"$$hashKey\":\"object:2545\"},{\"dn\":\"Error\",\"dv\":\"ERROR\",\"$$hashKey\":\"object:2546\"},{\"dn\":\"Sealed\",\"dv\":\"SEALED\",\"$$hashKey\":\"object:2548\"},{\"dn\":\"Pending\",\"dv\":\"PENDING\",\"$$hashKey\":\"object:2547\"}]},\"config\":{\"label\":\"Config Packages?\",\"visible\":\"N\",\"domainValues\":[{\"dn\":\"No\",\"dv\":\"N\",\"$$hashKey\":\"object:2549\"},{\"dn\":\"Yes\",\"dv\":\"Y\",\"$$hashKey\":\"object:2550\"}]},\"creation\":{\"label\":\"Creation Date\",\"visible\":\"N\",\"searchValue\":\"D1\",\"domainValues\":[{\"dn\":\"Today\",\"dv\":\"D1\",\"$$hashKey\":\"object:2555\"},{\"dn\":\"This Week\",\"dv\":\"D2\",\"$$hashKey\":\"object:2553\"},{\"dn\":\"This Month\",\"dv\":\"D3\",\"$$hashKey\":\"object:2552\"},{\"dn\":\"This Year\",\"dv\":\"D4\",\"$$hashKey\":\"object:2554\"},{\"dn\":\"All\",\"dv\":\"D5\",\"$$hashKey\":\"object:2551\"}]},\"releaseName\":{\"label\":\"Release Name\",\"visible\":\"N\"},\"releaseId\":{\"label\":\"Release Id\",\"visible\":\"N\"},\"pipelineBranch\":{\"label\":\"Pipeline Environment\",\"visible\":\"N\"}}","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

````JSON
{
    "type": "releaseMaintenanceBean",
    "allowMaintain": false,
    "duplicationRequest": false,
    "requestContext": {
        "batch": false,
        "batchJobId": "",
        "batchJobTotalThreads": 0,
        "batchJobType": "",
        "debugMode": false,
        "threadNumber": 999
    },
    "uiMessages": [],
    "allowVerify": false,
    "buildEnabled": false,
    "deferAutoDeployOnBuild": false,
    "numberOfThreads": 0,
    "pipelineMaxReleaseDisplayFilter": 0,
    "pullPackageOption": "A",
    "releases": [
        {
            "releaseId": "3120364661",
            "masterReleaseId": "NEWFOR_GS",
            "status": "PENDING",
            "creationDate": "2026-01-06T11:24:06-05:00",
            "creationDateFormatted": "Jan 6 2026, 11:24:06 AM",
            "description": "Testing realease for c2m25x",
            "requestor": "rchavan@myceli.com",
            "streamId": "CCS-PRT",
            "buildLogExists": false,
            "deploymentToStreamEligible": false,
            "productionTarget": false,
            "verifiedPackageCount": 0,
            "totalPackageCount": 0,
            "errPackageCount": 0,
            "compareJobs": [],
            "restoreReleases": []
        },
        {
            "releaseId": "3109999012",
            "masterReleaseId": "RESTORE.2773248681.C2M-QA",
            "status": "PENDING",
            "creationDate": "2025-12-05T02:51:39-05:00",
            "creationDateFormatted": "Dec 5 2025, 02:51:39 AM",
            "description": "RESTORE.2773248681.C2M-QA. Created for GS_PKG_RELEASE",
            "requestor": "rchavan@myceli.com",
            "streamId": "C2M-QA",
            "buildLogExists": false,
            "deploymentToStreamEligible": false,
            "productionTarget": false,
            "verifiedPackageCount": 0,
            "totalPackageCount": 0,
            "errPackageCount": 0,
            "compareJobs": [],
            "restoreReleases": []
        },
        {
            "releaseId": "2773248681",
            "masterReleaseId": "GS_PKG_RELEASE",
            "status": "DEPLOYED",
            "creationDate": "2025-12-05T02:11:24-05:00",
            "creationDateFormatted": "Dec 5 2025, 02:11:24 AM",
            "description": "Release created by gswami",
            "requestor": "rchavan@myceli.com",
            "streamId": "C2M-QA",
            "buildLogExists": false,
            "deploymentToStreamEligible": false,
            "productionTarget": false,
            "verifiedPackageCount": 0,
            "totalPackageCount": 0,
            "errPackageCount": 0,
            "compareJobs": [],
            "restoreReleases": []
        },
        {
            "releaseId": "2684752381",
            "masterReleaseId": "DUMMY-PKG-RELEASE",
            "status": "PENDING",
            "creationDate": "2025-12-05T02:05:25-05:00",
            "creationDateFormatted": "Dec 5 2025, 02:05:25 AM",
            "description": "DUMMY-PKG-RELEASE desc",
            "requestor": "rchavan@myceli.com",
            "streamId": "C2M-QA",
            "buildLogExists": false,
            "deploymentToStreamEligible": false,
            "productionTarget": false,
            "verifiedPackageCount": 0,
            "totalPackageCount": 0,
            "errPackageCount": 0,
            "compareJobs": [],
            "restoreReleases": []
        }
    ],
    "stopOnErrorFlag": false,
    "synchronousBuildRequest": false
}```
````

# create new release

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/read

# payload

{"mainRecordKey":"NEW","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

{
"type": "releaseMaintenanceBean",
"allowMaintain": true,
"duplicationRequest": false,
"mainRecordKey": "NEW",
"requestContext": {
"batch": false,
"batchJobId": "",
"batchJobTotalThreads": 0,
"batchJobType": "",
"contextUser": "rchavan@myceli.com",
"debugMode": false,
"environmentTypeMode": "C2M25x",
"threadNumber": 865
},
"uiMessages": [],
"allowVerify": false,
"buildEnabled": false,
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
"releases": [],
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
"userFunctions": []
}

# save button

https://demo1001.myceli.com/mmmWeb/app/releaseMaint/write

# payload of existing release

{"mainRecordKey":"1134967784","releases":[{"releaseId":"1134967784","masterReleaseId":"DEMO-REL","status":"PENDING","creationDate":"2025-12-23T22:59:36-05:00","creationDateFormatted":"Dec 23 2025, 10:59:36 PM","description":"DEMO-REL Desc","requestor":"rchavan@myceli.com","streamId":"CC_TEST_GS_PIPELINE","successorStreamId":"C2M-QA","buildLogExists":false,"deploymentToStreamEligible":false,"productionTarget":false,"verifiedPackageCount":0,"totalPackageCount":0,"errPackageCount":0,"pipelineInfoString":"C2M-MAIN - CC_TEST_GS_PIPELINE (pipeline for cc test)","colorPref":"#000000","packages":[{"packageId":"7439852465","packageDescription":"Test Pkg","packageStatus":"DEPLOYED","packageRequestor":"rchavan@myceli.com","masterPackageId":"PKG_001_TEST","snapshotCount":0,"contentType":"[C2M25x]","infoString":"PKG_001_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":1},{"packageId":"1328405376","packageDescription":"ME Test","packageStatus":"DEPLOYED","packageRequestor":"ZenOpsDemo4@myceli.com","masterPackageId":"ATCO_ME_TEST","snapshotCount":0,"contentType":"[CCS29]","infoString":"ATCO_ME_TEST(DEPLOYED)........ []","verifiedFlag":"N","isProposedOnly":"N","deploymentEligible":false,"verificationEligible":false,"validationStatus":"Not Requested","errorStatus":false,"sequence":2}],"logGroups":[{"opened":true,"groupName":"December 23, 2025","logs":[{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":1,"logCreationDate":"2025-12-23T22:59:36-05:00","logCreationDateFormatted":"10:59:36 PM","logType":"Package Addition","logEntity":"CONVERTED"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":2,"logCreationDate":"2025-12-23T22:59:36-05:00","logCreationDateFormatted":"10:59:36 PM","logType":"Package Addition","logEntity":"CONVERTED"},{"logMessage":"Package 'PKG_001_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":3,"logCreationDate":"2025-12-23T23:11:55-05:00","logCreationDateFormatted":"11:11:55 PM","logType":"Package Addition","logEntity":"PKG_001_TEST"},{"logMessage":"Package 'ATCO_ME_TEST' has been added to this release.","logUserName":"rchavan@myceli.com","logSequence":4,"logCreationDate":"2025-12-23T23:11:55-05:00","logCreationDateFormatted":"11:11:55 PM","logType":"Package Addition","logEntity":"ATCO_ME_TEST"}]}],"builds":[],"warnings":[],"schedule":[],"compareJobs":[],"restoreReleases":[],"reconciliations":[],"compareLogs":[],"compareChartData":[],"rowAction":"C"}],"transactionType":"REL_MAINT","duplicationRequest":false,"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# payload for new (we don't send mainrecord key, also i tried by adding a package so it has that in payload)

{"releases":[{"status":"PENDING","baselineConfigEligibilityFlag":"N","packages":[{"packageId":"1634771774","infoString":"GS_PKG(DEPLOYED).............. [C2M-QA]"}],"masterReleaseId":"NEW_RELEASE_GSS","streamId":"C2M-QA","description":"desssss","rowAction":"C"}],"transactionType":"REL_MAINT","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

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
"threadNumber": 867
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
"transactionType": "REL_MAINT",
"userFunctions": []
}
