## create package compare

# package search autocomplete

# api url

https://demo1001.myceli.com/mmmWeb/app/packageMaint/autoComplete

# payload

```Json
{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"autoCompleteSource":"PACKAGE","term":"Te"}
```

# response

```Json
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
        "threadNumber": 893
    },
    "uiMessages": [],
    "results": [
        {
            "id": "3356045481",
            "label": "GSTEST_CLONE",
            "value": "GSTEST_CLONE"
        },
        {
            "id": "2420777297",
            "label": "GS_TEST_2",
            "value": "GS_TEST_2"
        },
        {
            "id": "2367947275",
            "label": "TEST22",
            "value": "TEST22"
        },
        {
            "id": "9091624561",
            "label": "TEST3124003",
            "value": "TEST3124003"
        },
        {
            "id": "3710807654",
            "label": "C2M_PKG_TEST",
            "value": "C2M_PKG_TEST"
        },
        {
            "id": "8151968876",
            "label": "TEST_ASHOK_1",
            "value": "TEST_ASHOK_1"
        },
        {
            "id": "7439852465",
            "label": "PKG_001_TEST",
            "value": "PKG_001_TEST"
        },
        {
            "id": "1649347490",
            "label": "ASHOK_TEST1",
            "value": "ASHOK_TEST1"
        },
        {
            "id": "8728419376",
            "label": "REL_ME_TEST02.CCSPRT",
            "value": "REL_ME_TEST02.CCSPRT"
        },
        {
            "id": "1328405376",
            "label": "ATCO_ME_TEST",
            "value": "ATCO_ME_TEST"
        },
        {
            "id": "7457863085",
            "label": "ATCO.SANTAN.TEST",
            "value": "ATCO.SANTAN.TEST"
        },
        {
            "id": "7366074315",
            "label": "TEST_GIT_PACK",
            "value": "TEST_GIT_PACK"
        },
        {
            "id": "2660236422",
            "label": "ATCO.JOHN.TEST",
            "value": "ATCO.JOHN.TEST"
        },
        {
            "id": "1706265305",
            "label": "ATCO.JEREMY.TEST",
            "value": "ATCO.JEREMY.TEST"
        },
        {
            "id": "1826060944",
            "label": "CCS_SETUP_TEST_V2",
            "value": "CCS_SETUP_TEST_V2"
        },
        {
            "id": "1254949153",
            "label": "CCS_SETUP_TEST",
            "value": "CCS_SETUP_TEST"
        }
    ]
}
```

# environment defination

# api url

https://demo1001.myceli.com/mmmWeb/app/envMaint/read

# payload

{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

# response

```JSON
{
    "type": "environmentMaintenanceBean",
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
        "threadNumber": 891
    },
    "uiMessages": [],
    "allowRoleCreation": true,
    "buildEnvironmentListWork": [],
    "dataAccessRoles": [
        "ACCESS_DEV_SOURCE",
        "ACCESS_DEV_TARGET",
        "ACCESS_PRD_SOURCE",
        "ACCESS_PRD_TARGET",
        "ACCESS_QA_SOURCE",
        "ACCESS_QA_TARGET",
        "PUBLIC",
        "ACCESS_MST_SOURCE",
        "ACCESS_MST_TARGET",
        "ACCESS_TEST_SOURCE",
        "ACCESS_TEST_TARGET",
        "ACCESS_MIRROR_SOURCE",
        "BATCH_STARTED_CCBDEV"
    ],
    "environmentTypes": [
        {
            "environmentType": "CC_TEST_GS",
            "description": "CC for test"
        },
        {
            "environmentType": "C2m-Test",
            "description": "Just for testing"
        },
        {
            "environmentType": "MAX8",
            "description": "Maximo 8.x"
        },
        {
            "environmentType": "C2M25x",
            "description": "Oracle C2M 25.4"
        },
        {
            "environmentType": "CCS29",
            "description": "Oracle CCS 2.9.x"
        },
        {
            "environmentType": "OIC_V3",
            "description": "Oracle Integration Cloud (OIC) 3.x"
        }
    ],
    "environments": [
        {
            "environmentName": "C2MC",
            "displayText": "C2M QA Instance",
            "environmentType": "C2M25x",
            "role": "PUBLIC",
            "databaseUrl": "jdbc:oracle:thin:@(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=10.0.100.160)(PORT=1521))(CONNECT_DATA=(SERVER=DEDICATED)(SERVICE_NAME=C2MDB)(FAILOVER_MODE=(TYPE=select) (METHOD=basic))))",
            "databaseUser": "CISADM",
            "databasePassword": "DUMMY",
            "databasePoolMinSize": 0,
            "databasePoolMaxSize": 100,
            "databasePoolResizeQuantity": 20,
            "databasePoolIdleTimeout": 0,
            "soaEndPoint": "https://10.0.100.160:7502/ouaf/",
            "buildServerFlag": "N",
            "buildServerPollingFrequency": 0,
            "appServerPort": 0,
            "allowTempExtractionTableFlag": "N",
            "deploymentMode": "REPLACE",
            "cdcMonitorFlag": "N",
            "autoCompareFlag": "N",
            "pollingFrequency": 0,
            "repoType": "G",
            "lastSyncUser": "",
            "lastPollDateTimeFormatted": "",
            "lastSyncDateTimeFormatted": "",
            "repoTypeDisplay": "Git",
            "dataArea": "{\"additionalProperties\":[]}",
            "buildEligibleFlag": "Y",
            "allowDelete": true
        },
        {
            "environmentName": "C2ME",
            "displayText": "C2M (Source Subsetting)",
            "environmentType": "C2M25x",
            "role": "PUBLIC",
            "databaseUrl": "jdbc:oracle:thin:@(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=10.0.100.170)(PORT=1521))(CONNECT_DATA=(SERVER=DEDICATED)(SERVICE_NAME=C2MDB)(FAILOVER_MODE=(TYPE=select) (METHOD=basic))))",
            "databaseUser": "CISADM",
            "databasePassword": "DUMMY",
            "databasePoolMinSize": 0,
            "databasePoolMaxSize": 100,
            "databasePoolResizeQuantity": 20,
            "databasePoolIdleTimeout": 0,
            "soaEndPoint": "https://10.0.100.170:7502/ouaf/",
            "buildServerFlag": "N",
            "buildServerPollingFrequency": 0,
            "appServerPort": 0,
            "allowTempExtractionTableFlag": "N",
            "deploymentMode": "REPLACE",
            "cdcMonitorFlag": "N",
            "autoCompareFlag": "N",
            "pollingFrequency": 0,
            "repoType": "G",
            "lastSyncUser": "",
            "lastPollDateTimeFormatted": "",
            "lastSyncDateTimeFormatted": "",
            "repoTypeDisplay": "Git",
            "dataArea": "{\"additionalProperties\":[]}",
            "buildEligibleFlag": "Y",
            "allowDelete": true
        },
        {
            "environmentName": "C2m-test-env",
            "displayText": "C2m-test-env",
            "environmentType": "C2m-Test",
            "role": "PUBLIC",
            "databaseUrl": "jdbc:oracle:thin:@(DESCRIPTION=(enable=broken)(SDU=32767)(ADDRESS=(PROTOCOL=TCP)(HOST=10.0.100.160)(PORT=1521))(CONNECT_DATA=(SERVICE_NAME=C2MDB)))",
            "databaseUser": "testuser",
            "databasePassword": "DUMMY",
            "databasePoolMinSize": 0,
            "databasePoolMaxSize": 100,
            "databasePoolResizeQuantity": 20,
            "databasePoolIdleTimeout": 0,
            "soaEndPoint": "www.test.com/test",
            "soaAuthKey": "DUMMY",
            "buildServerFlag": "N",
            "buildServerPollingFrequency": 0,
            "appServerPort": 0,
            "allowTempExtractionTableFlag": "N",
            "deploymentMode": "REPLACE",
            "cdcMonitorFlag": "N",
            "autoCompareFlag": "N",
            "pollingFrequency": 0,
            "repoType": "G",
            "lastSyncUser": "",
            "lastPollDateTimeFormatted": "",
            "lastSyncDateTimeFormatted": "",
            "repoTypeDisplay": "Git",
            "dataArea": "{\"additionalProperties\":[{\"pn\":\"My Test Prop\",\"pv\":\"Prop Val\"}]}",
            "buildEligibleFlag": "Y",
            "allowDelete": true
        },
        {
            "environmentName": "CCSDEV",
            "displayText": "CCS Development Source",
            "environmentType": "CCS29",
            "role": "PUBLIC",
            "databaseUrl": "jdbc:oracle:thin:@(DESCRIPTION=(enable=broken)(SDU=32767)(ADDRESS=(PROTOCOL=TCP)(HOST=10.0.100.160)(PORT=1521))(CONNECT_DATA=(SERVICE_NAME=C2MDB)))",
            "databaseUser": "CISADM",
            "databasePassword": "DUMMY",
            "databasePoolMinSize": 0,
            "databasePoolMaxSize": 100,
            "databasePoolResizeQuantity": 20,
            "databasePoolIdleTimeout": 0,
            "buildServerFlag": "N",
            "buildServerPollingFrequency": 0,
            "appServerPort": 0,
            "allowTempExtractionTableFlag": "N",
            "deploymentMode": "REPLACE",
            "cdcMonitorFlag": "N",
            "autoCompareFlag": "N",
            "pollingFrequency": 0,
            "repoType": "G",
            "lastSyncUser": "",
            "lastPollDateTimeFormatted": "",
            "lastSyncDateTimeFormatted": "",
            "repoTypeDisplay": "Git",
            "dataArea": "{\"additionalProperties\":[]}",
            "buildEligibleFlag": "Y",
            "allowDelete": true
        },
        {
            "environmentName": "CCSPRT",
            "displayText": "CCS Pre-Release Testing (PRT)",
            "environmentType": "CCS29",
            "role": "PUBLIC",
            "databaseUrl": "https://us-phoenix-1.stg.utilities-cloud.oracleindustry.com/z5mkd7/dev/ccs/sql/rest",
            "databaseUser": "noc@myceli.com",
            "databasePassword": "DUMMY",
            "databasePoolMinSize": 0,
            "databasePoolMaxSize": 100,
            "databasePoolResizeQuantity": 20,
            "databasePoolIdleTimeout": 0,
            "soaEndPoint": "https://us-phoenix-1.stg.utilities-cloud.oracleindustry.com/z5mkd7/dev/ccs/web/",
            "soaAuthKey": "DUMMY",
            "buildServerFlag": "N",
            "buildServerPollingFrequency": 0,
            "appServerPort": 0,
            "allowTempExtractionTableFlag": "N",
            "deploymentMode": "REPLACE",
            "cdcMonitorFlag": "N",
            "autoCompareFlag": "N",
            "pollingFrequency": 0,
            "repoType": "G",
            "lastSyncUser": "",
            "lastPollDateTimeFormatted": "",
            "lastSyncDateTimeFormatted": "",
            "repoTypeDisplay": "Git",
            "dataArea": "{\"additionalProperties\":[{\"pn\":\"ouaf.ccs.object_storage.api_version\",\"pv\":\"20160918\"},{\"pn\":\"ouaf.ccs.object_storage.bucket_name\",\"pv\":\"CMA-Files\"},{\"pn\":\"ouaf.ccs.object_storage.endpoint\",\"pv\":\"https://objectstorage.us-ashburn-1.oraclecloud.com\"},{\"pn\":\"ouaf.ccs.object_storage.fingerprint\",\"pv\":\"${ALIAS=CCS_PRT_FINGERPRINT}\"},{\"pn\":\"ouaf.ccs.object_storage.local_private_key_path\",\"pv\":\"${ALIAS=CCS_PRT_RSA_CERT}\"},{\"pn\":\"ouaf.ccs.object_storage.namespace\",\"pv\":\"idai1kwzzj7o\"},{\"pn\":\"ouaf.ccs.object_storage.tenancy_ocid\",\"pv\":\"${ALIAS=CCS_PRT_TENANCY}\"},{\"pn\":\"ouaf.ccs.object_storage.user_ocid\",\"pv\":\"${ALIAS=CCS_PRT_USER}\"},{\"pn\":\"ouaf.ccs.webapp.userId\",\"pv\":\"MUSER\"}]}",
            "buildEligibleFlag": "Y",
            "allowDelete": true
        },
        {
            "environmentName": "MAX-PRT",
            "displayText": "Maximo PRT Instance",
            "environmentType": "MAX8",
            "role": "PUBLIC",
            "databaseUrl": "https://main.manage.sandbox-trial.suite.maximo.com/maximo",
            "databaseUser": "$(ALIAS= MAXIMO_CREDS}",
            "databasePassword": "DUMMY",
            "databasePoolMinSize": 0,
            "databasePoolMaxSize": 100,
            "databasePoolResizeQuantity": 20,
            "databasePoolIdleTimeout": 0,
            "soaEndPoint": "https://main.manage.sandbox-trial.suite.maximo.com/maximo/oslc/graphite/OPDASHBOARD/index.html#/Dashboard",
            "buildServerFlag": "N",
            "buildServerPollingFrequency": 0,
            "appServerPort": 0,
            "allowTempExtractionTableFlag": "N",
            "deploymentMode": "REPLACE",
            "cdcMonitorFlag": "N",
            "autoCompareFlag": "N",
            "pollingFrequency": 0,
            "repoType": "G",
            "lastSyncUser": "",
            "lastPollDateTimeFormatted": "",
            "lastSyncDateTimeFormatted": "",
            "repoTypeDisplay": "Git",
            "dataArea": "{\"additionalProperties\":[]}",
            "buildEligibleFlag": "Y",
            "allowDelete": true
        },
        {
            "environmentName": "MAXDEV",
            "displayText": "Maximo Development Instance",
            "environmentType": "MAX8",
            "role": "PUBLIC",
            "databaseUrl": "https://main.manage.sandbox-trial.suite.maximo.com/maximo",
            "databaseUser": "$(ALIAS= MAXIMO_CREDS}",
            "databasePassword": "DUMMY",
            "databasePoolMinSize": 0,
            "databasePoolMaxSize": 100,
            "databasePoolResizeQuantity": 20,
            "databasePoolIdleTimeout": 0,
            "soaEndPoint": "https://main.manage.sandbox-trial.suite.maximo.com/maximo/oslc/graphite/OPDASHBOARD/index.html#/Dashboard",
            "buildServerFlag": "N",
            "buildServerPollingFrequency": 0,
            "appServerPort": 0,
            "allowTempExtractionTableFlag": "N",
            "deploymentMode": "REPLACE",
            "cdcMonitorFlag": "N",
            "autoCompareFlag": "N",
            "pollingFrequency": 0,
            "repoType": "G",
            "lastSyncUser": "",
            "lastPollDateTimeFormatted": "",
            "lastSyncDateTimeFormatted": "",
            "repoTypeDisplay": "Git",
            "dataArea": "{\"additionalProperties\":[]}",
            "buildEligibleFlag": "Y",
            "allowDelete": true
        },
        {
            "environmentName": "OIC-DEV",
            "displayText": "OIC DEV",
            "environmentType": "OIC_V3",
            "role": "PUBLIC",
            "inboundExtractionProfile": "OIC_LOOKUP_INBOUND",
            "databaseUrl": "N/A",
            "databaseUser": "N/A",
            "databasePassword": "DUMMY",
            "databasePoolMinSize": 0,
            "databasePoolMaxSize": 100,
            "databasePoolResizeQuantity": 20,
            "databasePoolIdleTimeout": 0,
            "buildServerFlag": "N",
            "buildServerPollingFrequency": 0,
            "appServerPort": 0,
            "allowTempExtractionTableFlag": "N",
            "deploymentMode": "REPLACE",
            "cdcMonitorFlag": "N",
            "autoCompareFlag": "N",
            "repoURL": "https://github.com/missinggh/mycelium1",
            "branchName": "main",
            "pollingFrequency": 0,
            "repoType": "G",
            "lastPollDateTime": "2025-07-01T18:48:30.637-04:00",
            "lastSyncDateTime": "2025-06-04T19:50:23-04:00",
            "lastSyncUser": "mycelium",
            "lastPollDateTimeFormatted": " Jul 1, 06:48 PM",
            "lastSyncDateTimeFormatted": " Jun 4, 07:50 PM",
            "repoTypeDisplay": "Git",
            "gitKeyLocation": "${ALIAS=GITHUB_KEY}",
            "dataArea": "{\"additionalProperties\":[{\"pn\":\"GITHUB_REPO_APP_ID\",\"pv\":\"1394456\"},{\"pn\":\"GITHUB_REPO_TOKEN_URL\",\"pv\":\"https://api.github.com/app/installations/70903524/access_tokens\"},{\"pn\":\"OIC_AUTH_SCOPE_URL\",\"pv\":\"https://5A58637D2AFC4461A3A44CE39FB093EC.integration.us-ashburn-1.ocp.oraclecloud.com:443urn:opc:resource:consumer::all\"},{\"pn\":\"OIC_CLIENT_ID\",\"pv\":\"${ALIAS=OIC_PRT_CLIENT_ID}\"},{\"pn\":\"OIC_CLIENT_SECRET\",\"pv\":\"${ALIAS=OIC_PRT_SECRET_TOKEN}\"},{\"pn\":\"OIC_IAR_BASE_URL\",\"pv\":\"https://design.integration.us-ashburn-1.ocp.oraclecloud.com/ic/api/integration/v1/integrations/\"},{\"pn\":\"OIC_INTEGRATION_INST\",\"pv\":\"myceliumintegrations-idzxazt7wpyx-ia\"},{\"pn\":\"OIC_TOKEN_URL\",\"pv\":\"https://idcs-2e851f9730024506916eba4032b4b059.identity.oraclecloud.com:443/oauth2/v1/token\"}]}",
            "buildEligibleFlag": "Y",
            "allowDelete": true
        },
        {
            "environmentName": "OICPRT",
            "displayText": "OIC Pre-Release Testing (PRT)",
            "environmentType": "OIC_V3",
            "role": "PUBLIC",
            "inboundExtractionProfile": "OIC_LOOKUP_INBOUND",
            "databaseUrl": "N/A",
            "databaseUser": "N/A",
            "databasePassword": "DUMMY",
            "databasePoolMinSize": 0,
            "databasePoolMaxSize": 100,
            "databasePoolResizeQuantity": 20,
            "databasePoolIdleTimeout": 0,
            "buildServerFlag": "N",
            "buildServerPollingFrequency": 0,
            "lastMasterRelease": "JIRA-001-RELEASE",
            "appServerPort": 0,
            "allowTempExtractionTableFlag": "N",
            "deploymentMode": "REPLACE",
            "cdcMonitorFlag": "N",
            "autoCompareFlag": "N",
            "repoURL": "https://bitbucket.org/myceliumsoftware/oic_int_demo.git",
            "branchName": "master",
            "branchUser": "${ALIAS=OIC_PRT_REPO_CRED}",
            "pollingFrequency": 0,
            "repoType": "G",
            "lastSyncUser": "",
            "lastPollDateTimeFormatted": "",
            "lastSyncDateTimeFormatted": "",
            "repoTypeDisplay": "Git",
            "dataArea": "{\"additionalProperties\":[{\"pn\":\"OIC_AUTH_SCOPE_URL\",\"pv\":\"https://A3E95194939C4984979F909AFA7AD2C5.integration.us-ashburn-1.ocp.oraclecloud.com:443urn:opc:resource:consumer::all\"},{\"pn\":\"OIC_CLIENT_ID\",\"pv\":\"${ALIAS=OIC_PRT_CLIENT_ID}\"},{\"pn\":\"OIC_CLIENT_SECRET\",\"pv\":\"${ALIAS=OIC_PRT_SECRET_TOKEN}\"},{\"pn\":\"OIC_IAR_BASE_URL\",\"pv\":\"https://design.integration.us-ashburn-1.ocp.oraclecloud.com/ic/api/integration/v1/integrations/\"},{\"pn\":\"OIC_INTEGRATION_INST\",\"pv\":\"myceliumprt-idzxazt7wpyx-ia\"},{\"pn\":\"OIC_TOKEN_URL\",\"pv\":\"https://idcs-2e851f9730024506916eba4032b4b059.identity.oraclecloud.com:443/oauth2/v1/token\"}]}",
            "buildEligibleFlag": "Y",
            "allowDelete": true
        },
        {
            "environmentName": "Test_GIT",
            "displayText": "OIC DEV 2",
            "environmentType": "OIC_V3",
            "role": "PUBLIC",
            "databaseUrl": "N/A",
            "databaseUser": "N/A",
            "databasePassword": "DUMMY",
            "databasePoolMinSize": 0,
            "databasePoolMaxSize": 100,
            "databasePoolResizeQuantity": 20,
            "databasePoolIdleTimeout": 0,
            "buildServerFlag": "N",
            "buildServerPollingFrequency": 0,
            "appServerPort": 0,
            "allowTempExtractionTableFlag": "N",
            "deploymentMode": "REPLACE",
            "cdcMonitorFlag": "N",
            "autoCompareFlag": "N",
            "repoURL": "https://github.com/joibar432/mycelium1",
            "branchName": "main",
            "branchUser": "joab11223344556677@gmail.com",
            "branchPassword": "howfcWERKK%%598",
            "pollingFrequency": 0,
            "repoType": "G",
            "lastPollDateTime": "2025-06-06T09:18:55.525-04:00",
            "lastSyncDateTime": "2025-06-05T15:20:37-04:00",
            "lastSyncUser": "mycelium",
            "lastPollDateTimeFormatted": " Jun 6, 09:18 AM",
            "lastSyncDateTimeFormatted": " Jun 5, 03:20 PM",
            "repoTypeDisplay": "Git",
            "dataArea": "{\"additionalProperties\":[]}",
            "buildEligibleFlag": "Y",
            "allowDelete": true
        }
    ],
    "extractionProfiles": [
        "OIC_LOOKUP_INBOUND"
    ],
    "jndiSources": [],
    "securityRoles": [
        "ACCESS_DEV_SOURCE",
        "ACCESS_DEV_TARGET",
        "ACCESS_MIRROR_SOURCE",
        "ACCESS_MST_SOURCE",
        "ACCESS_MST_TARGET",
        "ACCESS_PRD_SOURCE",
        "ACCESS_PRD_TARGET",
        "ACCESS_QA_SOURCE",
        "ACCESS_QA_TARGET",
        "ACCESS_TEST_SOURCE",
        "ACCESS_TEST_TARGET",
        "ADMIN-CONV",
        "ADMIN-CORR",
        "ADMIN-ENV",
        "ADMIN-EXPORT IMPORT SCRIPTS",
        "ADMIN-EXT-RULE",
        "ADMIN-PRECOND",
        "ADMIN-SNAP-PROF",
        "ADMIN-TARGET-DEF",
        "ADMIN-TEST",
        "BATCH-MAINT",
        "BATCH_CANCELED_CCBDEV24",
        "BATCH_COMPLETED_CCBDEV24",
        "BATCH_PAUSED_CCBDEV24",
        "BATCH_STARTED_CCBDEV",
        "BATCH_STARTED_CCBDEV24",
        "CDM-SAVE-FOLDER",
        "CDM-SAVE-QRY",
        "CICD-ENV",
        "CICD_PING_CCBDEV24",
        "DATA-RETENTION",
        "DEFAULT",
        "MIG-APPR-DFLT",
        "MIG-APPR-MST",
        "MIG-APPR-PROD",
        "MIG-APPR-PROD-TRN",
        "MIG-APPR-QA",
        "PACKAGE-COMPARE",
        "PACKAGE-MAINT",
        "PUBLIC",
        "RELEASE-CODE-GEN",
        "RELEASE-COMPARE",
        "RELEASE-DEP",
        "RELEASE-MAINT",
        "RELEASE_BUILD_CCBDEV24",
        "RELEASE_DEPLOY_CCBDEV24",
        "REVIEW-ENV",
        "SEC-MAINT",
        "SYSTEM"
    ],
    "transactionType": "ENV_LIST"
}
```

# compare package

https://demo1001.myceli.com/mmmWeb/app/packageMaint/write

# payload 1 (diff options)

```JSON
{"mainRecordKey":"3785691695","packages":[{"packageId":"3785691695","packageType":"CONFIG","status":"PENDING","requestor":"rchavan@myceli.com","creationDate":"2026-01-08T03:06:59-05:00","creationDateFormatted":"Jan 8 2026, 03:06:59 AM","masterPackageId":"NEW_PKG_JAN","description":"just a another new pkg","totalSnapshotItems":0,"contentType":"","allowArchive":"Y","configPackageFlag":"Y","activeWorkflowFlag":"N","broadCastGroup":"SYSTEM","allowAccess":true,"availableActions":[],"snapshots":[{"snapshotId":852085235268767,"dataset":"ACCT MGMT GR","datasetInfo":"Account Management Group (ACCT MGMT GR)","infoString":"KEYACCT ","sourceEnv":"C2MC","creationDate":"2026-01-08T03:55:32.58-05:00","creationDateFormatted":"Jan 8 2026, 03:55:32 AM","isHierarchial":false,"isNoted":false,"cleanupOnlyFlag":"N","csvHeaders":{"entry":[]},"hierarchial":false}],"logs":[{"logMessage":"Package Status change from INITIAL to PENDING","logUserName":"rchavan@myceli.com","logSequence":1,"logCreationDate":"2026-01-08T03:06:59-05:00","logCreationDateFormatted":"Jan 8 2026, 03:06:59 AM"},{"logMessage":"Extracted ACCT MGMT GR using Key Value: ACCT_MGMT_GRP_CD=KEYACCT | and Snapshot Profile: ","logUserName":"rchavan@myceli.com","logSequence":2,"logCreationDate":"2026-01-08T03:55:31-05:00","logCreationDateFormatted":"Jan 8 2026, 03:55:31 AM"},{"logMessage":"Package Status change from PENDING to ARCHIVED","logUserName":"rchavan@myceli.com","logSequence":3,"logCreationDate":"2026-01-08T04:16:27-05:00","logCreationDateFormatted":"Jan 8 2026, 04:16:27 AM"},{"logMessage":"Package Status change from ARCHIVED to PENDING","logUserName":"rchavan@myceli.com","logSequence":4,"logCreationDate":"2026-01-08T04:16:39-05:00","logCreationDateFormatted":"Jan 8 2026, 04:16:39 AM"},{"logMessage":"Package Status change from PENDING to ARCHIVED","logUserName":"rchavan@myceli.com","logSequence":5,"logCreationDate":"2026-01-08T04:35:51-05:00","logCreationDateFormatted":"Jan 8 2026, 04:35:51 AM"},{"logMessage":"Package Status change from ARCHIVED to PENDING","logUserName":"rchavan@myceli.com","logSequence":6,"logCreationDate":"2026-01-08T04:37:04-05:00","logCreationDateFormatted":"Jan 8 2026, 04:37:04 AM"}],"notes":[{"noteId":"3982612926","noteMessage":"details","noteUserName":"rchavan@myceli.com","noteCreationDateFormatted":"Jan 8 2026, 04:02:01 AM","fileName":"snapshots-2420777297.csv","noteCreationDate":"2026-01-08T04:02:01-05:00"}],"versionedItems":[],"migrationRequests":[],"compareJobs":[],"userGroupWorkList":[{"auditLogs":[],"users":[],"roles":[]},{"auditLogs":[],"id":"C2MC_EMAIL_GROUP","displayText":"C2MC Email Notification Group","users":[],"roles":[]},{"auditLogs":[],"id":"C2m-test-env_EMAIL_GROUP","displayText":"C2m-test-env Email Notification Group","users":[],"roles":[]},{"auditLogs":[],"id":"SYSTEM","displayText":"System Administrators","users":[],"roles":[]}],"packageData":[],"reconciliations":[],"relatedReleases":[],"allowMaintain":true,"replicationCount":0}],"transactionType":"COMPARE","contextUrl":"https://demo1001.myceli.com/mmmWeb","processingOption":"B","scheduleDateTime":"2026-01-09T19:16:30.000Z","numberOfThreads":2,"comparisonEnvironment":"C2MC","suppressMatches":"N","retainMatches":"Y","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}
```

# payload 2 (package option)

```JSON

{"mainRecordKey":"0042743320","packages":[{"packageId":"3785691695","packageType":"CONFIG","status":"PENDING","requestor":"rchavan@myceli.com","creationDate":"2026-01-08T03:06:59-05:00","creationDateFormatted":"Jan 8 2026, 03:06:59 AM","masterPackageId":"NEW_PKG_JAN","description":"just a another new pkg","totalSnapshotItems":0,"contentType":"","allowArchive":"Y","configPackageFlag":"Y","activeWorkflowFlag":"N","broadCastGroup":"SYSTEM","allowAccess":true,"availableActions":[],"snapshots":[{"snapshotId":852085235268767,"dataset":"ACCT MGMT GR","datasetInfo":"Account Management Group (ACCT MGMT GR)","infoString":"KEYACCT   ","sourceEnv":"C2MC","creationDate":"2026-01-08T03:55:32.58-05:00","creationDateFormatted":"Jan 8 2026, 03:55:32 AM","isHierarchial":false,"isNoted":false,"cleanupOnlyFlag":"N","csvHeaders":{"entry":[]},"hierarchial":false}],"logs":[{"logMessage":"Package Status change from INITIAL to PENDING","logUserName":"rchavan@myceli.com","logSequence":1,"logCreationDate":"2026-01-08T03:06:59-05:00","logCreationDateFormatted":"Jan 8 2026, 03:06:59 AM"},{"logMessage":"Extracted ACCT MGMT GR using Key Value: ACCT_MGMT_GRP_CD=KEYACCT   | and Snapshot Profile: ","logUserName":"rchavan@myceli.com","logSequence":2,"logCreationDate":"2026-01-08T03:55:31-05:00","logCreationDateFormatted":"Jan 8 2026, 03:55:31 AM"},{"logMessage":"Package Status change from PENDING to ARCHIVED","logUserName":"rchavan@myceli.com","logSequence":3,"logCreationDate":"2026-01-08T04:16:27-05:00","logCreationDateFormatted":"Jan 8 2026, 04:16:27 AM"},{"logMessage":"Package Status change from ARCHIVED to PENDING","logUserName":"rchavan@myceli.com","logSequence":4,"logCreationDate":"2026-01-08T04:16:39-05:00","logCreationDateFormatted":"Jan 8 2026, 04:16:39 AM"},{"logMessage":"Package Status change from PENDING to ARCHIVED","logUserName":"rchavan@myceli.com","logSequence":5,"logCreationDate":"2026-01-08T04:35:51-05:00","logCreationDateFormatted":"Jan 8 2026, 04:35:51 AM"},{"logMessage":"Package Status change from ARCHIVED to PENDING","logUserName":"rchavan@myceli.com","logSequence":6,"logCreationDate":"2026-01-08T04:37:04-05:00","logCreationDateFormatted":"Jan 8 2026, 04:37:04 AM"}],"notes":[{"noteId":"3982612926","noteMessage":"details","noteUserName":"rchavan@myceli.com","noteCreationDateFormatted":"Jan 8 2026, 04:02:01 AM","fileName":"snapshots-2420777297.csv","noteCreationDate":"2026-01-08T04:02:01-05:00"}],"versionedItems":[],"migrationRequests":[],"compareJobs":[],"userGroupWorkList":[{"auditLogs":[],"users":[],"roles":[]},{"auditLogs":[],"id":"C2MC_EMAIL_GROUP","displayText":"C2MC Email Notification Group","users":[],"roles":[]},{"auditLogs":[],"id":"C2m-test-env_EMAIL_GROUP","displayText":"C2m-test-env Email Notification Group","users":[],"roles":[]},{"auditLogs":[],"id":"SYSTEM","displayText":"System Administrators","users":[],"roles":[]}],"packageData":[],"reconciliations":[],"relatedReleases":[],"allowMaintain":true,"replicationCount":0}],"transactionType":"COMPARE","contextUrl":"https://demo1001.myceli.com/mmmWeb","processingOption":"B","scheduleDateTime":"2026-01-08T19:33:37.000Z","numberOfThreads":1,"comparisonEnvironment":"","comparisonPackageId":"3356045481","suppressMatches":"N","retainMatches":"N","requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}
```

# response

```JSON
{
    "type": "packageMaintenanceBean",
    "allowMaintain": false,
    "duplicationRequest": false,
    "mainRecordKey": "0042743320",
    "requestContext": {
        "batch": false,
        "batchJobId": "",
        "batchJobTotalThreads": 0,
        "batchJobType": "",
        "contextUser": "rchavan@myceli.com",
        "debugMode": false,
        "environmentTypeMode": "C2M25x",
        "threadNumber": 896
    },
    "uiMessages": [],
    "allowCompare": false,
    "batchJobId": "0042743320",
    "comparisonEnvironment": "C2MC",
    "filterByCurrentUser": false,
    "filterByOpen": false,
    "includeAttachments": false,
    "numberOfThreads": 2,
    "packageTypes": [],
    "packages": [
        {
            "packageId": "3785691695",
            "packageType": "CONFIG",
            "status": "PENDING",
            "requestor": "rchavan@myceli.com",
            "creationDate": "2026-01-08T03:06:59-05:00",
            "creationDateFormatted": "Jan 8 2026, 03:06:59 AM",
            "masterPackageId": "NEW_PKG_JAN",
            "description": "just a another new pkg",
            "totalSnapshotItems": 0,
            "contentType": "",
            "allowArchive": "Y",
            "configPackageFlag": "Y",
            "activeWorkflowFlag": "N",
            "broadCastGroup": "SYSTEM",
            "allowAccess": true,
            "availableActions": [],
            "snapshots": [
                {
                    "snapshotId": 852085235268767,
                    "dataset": "ACCT MGMT GR",
                    "datasetInfo": "Account Management Group (ACCT MGMT GR)",
                    "infoString": "KEYACCT   ",
                    "sourceEnv": "C2MC",
                    "creationDate": "2026-01-08T03:55:32.58-05:00",
                    "creationDateFormatted": "Jan 8 2026, 03:55:32 AM",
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
                    "logCreationDate": "2026-01-08T03:06:59-05:00",
                    "logCreationDateFormatted": "Jan 8 2026, 03:06:59 AM"
                },
                {
                    "logMessage": "Extracted ACCT MGMT GR using Key Value: ACCT_MGMT_GRP_CD=KEYACCT   | and Snapshot Profile: ",
                    "logUserName": "rchavan@myceli.com",
                    "logSequence": 2,
                    "logCreationDate": "2026-01-08T03:55:31-05:00",
                    "logCreationDateFormatted": "Jan 8 2026, 03:55:31 AM"
                },
                {
                    "logMessage": "Package Status change from PENDING to ARCHIVED",
                    "logUserName": "rchavan@myceli.com",
                    "logSequence": 3,
                    "logCreationDate": "2026-01-08T04:16:27-05:00",
                    "logCreationDateFormatted": "Jan 8 2026, 04:16:27 AM"
                },
                {
                    "logMessage": "Package Status change from ARCHIVED to PENDING",
                    "logUserName": "rchavan@myceli.com",
                    "logSequence": 4,
                    "logCreationDate": "2026-01-08T04:16:39-05:00",
                    "logCreationDateFormatted": "Jan 8 2026, 04:16:39 AM"
                },
                {
                    "logMessage": "Package Status change from PENDING to ARCHIVED",
                    "logUserName": "rchavan@myceli.com",
                    "logSequence": 5,
                    "logCreationDate": "2026-01-08T04:35:51-05:00",
                    "logCreationDateFormatted": "Jan 8 2026, 04:35:51 AM"
                },
                {
                    "logMessage": "Package Status change from ARCHIVED to PENDING",
                    "logUserName": "rchavan@myceli.com",
                    "logSequence": 6,
                    "logCreationDate": "2026-01-08T04:37:04-05:00",
                    "logCreationDateFormatted": "Jan 8 2026, 04:37:04 AM"
                }
            ],
            "notes": [
                {
                    "noteId": "3982612926",
                    "noteMessage": "details",
                    "noteUserName": "rchavan@myceli.com",
                    "noteCreationDateFormatted": "Jan 8 2026, 04:02:01 AM",
                    "fileName": "snapshots-2420777297.csv",
                    "noteCreationDate": "2026-01-08T04:02:01-05:00"
                }
            ],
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
    "processingOption": "B",
    "retainMatches": "Y",
    "scheduleDateTime": "2026-01-09T14:16:30-05:00",
    "snapshotMaxResults": 0,
    "snapshotTotalResults": 0,
    "sourceControlListWork": [],
    "suppressMatches": "N",
    "transactionType": "COMPARE",
    "triggeredFromUI": true
}
```
