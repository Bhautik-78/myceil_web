# API : Read

https://demo1001.myceli.com/mmmWeb/app/landingMaint/read

Body :
{"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"}}

Response :
{
"type": "landingBean",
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
"threadNumber": 806
},
"uiMessages": [],
"automationOnlyFlag": "N",
"edmsOwner": true,
"environmentSizes": [],
"myPackages": [
{
"packageId": "1333684557",
"workflowStatus": "Submitted for Review",
"creationDateFormatted": "Dec 24 2025, 06:25:48 AM",
"masterPackageId": "DUMMY-PKG1",
"description": "DUMMY-PKG1 desc",
"status": "Pending",
"isSelected": "N",
"availableActions": []
},
{
"packageId": "9091624561",
"workflowStatus": "Submitted for Review",
"creationDateFormatted": "Dec 19 2025, 12:30:26 PM",
"masterPackageId": "TEST3124003",
"description": "123123123",
"status": "Pending",
"isSelected": "N",
"availableActions": []
},
{
"packageId": "5895866950",
"workflowStatus": "Submitted for Review",
"creationDateFormatted": "Dec 18 2025, 07:07:48 AM",
"masterPackageId": "DEMO_PKG",
"description": "DEMO_PKG Desc",
"status": "Pending",
"isSelected": "N",
"availableActions": []
},
{
"packageId": "3202000112",
"workflowStatus": "Submitted for Review",
"creationDateFormatted": "Dec 5 2025, 02:51:40 AM",
"masterPackageId": "GS_PKG-2773248681.C2MC",
"description": "This is test by gs 2 C2MC",
"status": "Sealed",
"isSelected": "N",
"availableActions": []
},
{
"packageId": "1717924094",
"workflowStatus": "Submitted for Review",
"creationDateFormatted": "Dec 4 2025, 06:50:42 AM",
"masterPackageId": "DUMMY-PKG",
"description": "DUMMY-PKG DESC",
"status": "Pending",
"isSelected": "N",
"availableActions": []
}
],
"recentDeployments": [
{
"packageId": "1634771774",
"dateDeployedFormatted": "Dec 4 2025, 06:28:37 AM",
"masterPackageId": "GS_PKG",
"description": "This is test by gs 2",
"targetDefinition": ""
}
],
"targetDefinitionInfoListWork": [
{
"targetDefinition": "C2M-QA",
"targetDefinitionDisplayText": "C2M QA"
},
{
"targetDefinition": "CCS-PRT",
"targetDefinitionDisplayText": "CCS Pre-Release Testing"
},
{
"targetDefinition": "CCS-SIT",
"targetDefinitionDisplayText": "CCS System Integration Testing"
},
{
"targetDefinition": "MAX-PRT",
"targetDefinitionDisplayText": "Maximo PRT"
},
{
"targetDefinition": "OIC-PRT",
"targetDefinitionDisplayText": "OIC PRT"
},
{
"targetDefinition": "CC_TEST_GS_PIPELINE",
"targetDefinitionDisplayText": "pipeline for cc test"
}
],
"workflowSummary": [
{
"targetDefinition": "CCS-SIT",
"workflowType": "DEFAULT",
"statusDescription": "Submitted for Review",
"colorCode": "#1CAC78",
"iterimFlag": "W",
"count": 1,
"refKey": "DEFAULTSUBMITTEDWCCS-SIT",
"migrationRequests": [
{
"packageId": "1728180575",
"workflowStatus": "Submitted for Review",
"requestDateFormatted": "Jun 10 2025, 01:04:41 PM",
"masterPackageId": "ATCO.ME.JUN10.001",
"description": "Package testing",
"targetDefinition": "CCS-SIT",
"isSelected": "N"
}
],
"availableActions": [
{
"outcomeStatus": "APPROVED",
"actionDisplayText": "Approve",
"role": "MIG-APPR-DFLT",
"colorCode": "#1CAC78"
},
{
"outcomeStatus": "REJECTED",
"actionDisplayText": "Reject",
"role": "MIG-APPR-DFLT",
"colorCode": "#1CAC78"
}
]
},
{
"targetDefinition": "C2M-QA",
"workflowType": "DEFAULT",
"statusDescription": "Submitted for Review",
"colorCode": "#1CAC78",
"iterimFlag": "W",
"count": 1,
"refKey": "DEFAULTSUBMITTEDWC2M-QA",
"migrationRequests": [
{
"packageId": "1717924094",
"workflowStatus": "Submitted for Review",
"requestDateFormatted": "Dec 4 2025, 06:50:42 AM",
"masterPackageId": "DUMMY-PKG",
"description": "DUMMY-PKG DESC",
"targetDefinition": "C2M-QA",
"isSelected": "N"
},
{
"packageId": "5895866950",
"workflowStatus": "Submitted for Review",
"requestDateFormatted": "Dec 18 2025, 07:07:48 AM",
"masterPackageId": "DEMO_PKG",
"description": "DEMO_PKG Desc",
"targetDefinition": "C2M-QA",
"isSelected": "N"
},
{
"packageId": "9091624561",
"workflowStatus": "Submitted for Review",
"requestDateFormatted": "Dec 19 2025, 12:30:26 PM",
"masterPackageId": "TEST3124003",
"description": "123123123",
"targetDefinition": "C2M-QA",
"isSelected": "N"
},
{
"packageId": "3202000112",
"workflowStatus": "Submitted for Review",
"requestDateFormatted": "Dec 5 2025, 02:51:40 AM",
"masterPackageId": "GS_PKG-2773248681.C2MC",
"description": "This is test by gs 2 C2MC",
"targetDefinition": "C2M-QA",
"isSelected": "N"
},
{
"packageId": "1333684557",
"workflowStatus": "Submitted for Review",
"requestDateFormatted": "Dec 24 2025, 06:25:48 AM",
"masterPackageId": "DUMMY-PKG1",
"description": "DUMMY-PKG1 desc",
"targetDefinition": "C2M-QA",
"isSelected": "N"
}
],
"availableActions": [
{
"outcomeStatus": "APPROVED",
"actionDisplayText": "Approve",
"role": "MIG-APPR-DFLT",
"colorCode": "#1CAC78"
},
{
"outcomeStatus": "REJECTED",
"actionDisplayText": "Reject",
"role": "MIG-APPR-DFLT",
"colorCode": "#1CAC78"
}
]
},
{
"targetDefinition": "CCS-PRT",
"workflowType": "DEFAULT",
"statusDescription": "Submitted for Review",
"colorCode": "#1CAC78",
"iterimFlag": "W",
"count": 1,
"refKey": "DEFAULTSUBMITTEDWCCS-PRT",
"migrationRequests": [
{
"packageId": "3495180756",
"workflowStatus": "Submitted for Review",
"requestDateFormatted": "Nov 20 2025, 11:44:41 AM",
"masterPackageId": "DEMP1",
"description": "demo",
"targetDefinition": "CCS-PRT",
"isSelected": "N"
}
],
"availableActions": [
{
"outcomeStatus": "APPROVED",
"actionDisplayText": "Approve",
"role": "MIG-APPR-DFLT",
"colorCode": "#1CAC78"
},
{
"outcomeStatus": "REJECTED",
"actionDisplayText": "Reject",
"role": "MIG-APPR-DFLT",
"colorCode": "#1CAC78"
}
]
}
]
}

# API approve request:

https://demo1001.myceli.com/mmmWeb/app/landingMaint/write

# post data :

{"type":"landingBean","allowMaintain":false,"duplicationRequest":false,"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"uiMessages":[],"automationOnlyFlag":"N","edmsOwner":true,"environmentSizes":[],"myPackages":[{"packageId":"1333684557","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 24 2025, 06:25:48 AM","masterPackageId":"DUMMY-PKG1","description":"DUMMY-PKG1 desc","status":"Sealed","isSelected":"N","availableActions":[]},{"packageId":"9091624561","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 19 2025, 12:30:26 PM","masterPackageId":"TEST3124003","description":"123123123","status":"Pending","isSelected":"N","availableActions":[]},{"packageId":"5895866950","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 18 2025, 07:07:48 AM","masterPackageId":"DEMO_PKG","description":"DEMO_PKG Desc","status":"Sealed","isSelected":"N","availableActions":[]},{"packageId":"3202000112","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 5 2025, 02:51:40 AM","masterPackageId":"GS_PKG-2773248681.C2MC","description":"This is test by gs 2 C2MC","status":"Sealed","isSelected":"N","availableActions":[]},{"packageId":"1717924094","workflowStatus":"Approved","creationDateFormatted":"Dec 4 2025, 06:50:42 AM","masterPackageId":"DUMMY-PKG","description":"DUMMY-PKG DESC","status":"Sealed","isSelected":"N","availableActions":[]}],"recentDeployments":[{"packageId":"1634771774","dateDeployedFormatted":"Dec 4 2025, 06:28:37 AM","masterPackageId":"GS_PKG","description":"This is test by gs 2","targetDefinition":""}],"workflowSummary":[{"targetDefinition":"CCS-SIT","workflowType":"DEFAULT","statusDescription":"Submitted for Review","colorCode":"#1CAC78","iterimFlag":"W","count":1,"refKey":"DEFAULTSUBMITTEDWCCS-SIT","migrationRequests":[{"packageId":"1728180575","workflowStatus":"Submitted for Review","requestDateFormatted":"Jun 10 2025, 01:04:41 PM","masterPackageId":"ATCO.ME.JUN10.001","description":"Package testing","targetDefinition":"CCS-SIT","isSelected":"Y"}],"availableActions":[{"outcomeStatus":"REJECTED","actionDisplayText":"Reject","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"},{"outcomeStatus":"APPROVED","actionDisplayText":"Approve","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"}]},{"targetDefinition":"C2M-QA","workflowType":"DEFAULT","statusDescription":"Submitted for Review","colorCode":"#1CAC78","iterimFlag":"W","count":1,"refKey":"DEFAULTSUBMITTEDWC2M-QA","migrationRequests":[{"packageId":"9091624561","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 19 2025, 12:30:26 PM","masterPackageId":"TEST3124003","description":"123123123","targetDefinition":"C2M-QA","isSelected":"N"},{"packageId":"5895866950","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 18 2025, 07:07:48 AM","masterPackageId":"DEMO_PKG","description":"DEMO_PKG Desc","targetDefinition":"C2M-QA","isSelected":"N"},{"packageId":"3202000112","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 5 2025, 02:51:40 AM","masterPackageId":"GS_PKG-2773248681.C2MC","description":"This is test by gs 2 C2MC","targetDefinition":"C2M-QA","isSelected":"N"},{"packageId":"1333684557","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 24 2025, 06:25:48 AM","masterPackageId":"DUMMY-PKG1","description":"DUMMY-PKG1 desc","targetDefinition":"C2M-QA","isSelected":"N"}],"availableActions":[{"outcomeStatus":"REJECTED","actionDisplayText":"Reject","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"},{"outcomeStatus":"APPROVED","actionDisplayText":"Approve","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"}]},{"targetDefinition":"CCS-PRT","workflowType":"DEFAULT","statusDescription":"Submitted for Review","colorCode":"#1CAC78","iterimFlag":"W","count":1,"refKey":"DEFAULTSUBMITTEDWCCS-PRT","migrationRequests":[{"packageId":"3495180756","workflowStatus":"Submitted for Review","requestDateFormatted":"Nov 20 2025, 11:44:41 AM","masterPackageId":"DEMP1","description":"demo","targetDefinition":"CCS-PRT","isSelected":"N"}],"availableActions":[{"outcomeStatus":"REJECTED","actionDisplayText":"Reject","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"},{"outcomeStatus":"APPROVED","actionDisplayText":"Approve","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"}]}],"workflowComments":"approve","transactionType":"WORKFLOW","workflowStatus":"APPROVED","workflowRefKey":"DEFAULTSUBMITTEDWCCS-SIT"}

# response :

{
"type": "landingBean",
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
"threadNumber": 830
},
"uiMessages": [],
"automationOnlyFlag": "N",
"edmsOwner": false,
"environmentSizes": [],
"myPackages": [],
"recentDeployments": [],
"targetDefinitionInfoListWork": [],
"workflowSummary": []
}

# API reject request:

https://demo1001.myceli.com/mmmWeb/app/landingMaint/write

# post data :

{"type":"landingBean","allowMaintain":false,"duplicationRequest":false,"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"uiMessages":[],"automationOnlyFlag":"N","edmsOwner":true,"environmentSizes":[],"myPackages":[{"packageId":"1333684557","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 24 2025, 06:25:48 AM","masterPackageId":"DUMMY-PKG1","description":"DUMMY-PKG1 desc","status":"Sealed","isSelected":"N","availableActions":[]},{"packageId":"9091624561","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 19 2025, 12:30:26 PM","masterPackageId":"TEST3124003","description":"123123123","status":"Pending","isSelected":"N","availableActions":[]},{"packageId":"5895866950","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 18 2025, 07:07:48 AM","masterPackageId":"DEMO_PKG","description":"DEMO_PKG Desc","status":"Sealed","isSelected":"N","availableActions":[]},{"packageId":"3202000112","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 5 2025, 02:51:40 AM","masterPackageId":"GS_PKG-2773248681.C2MC","description":"This is test by gs 2 C2MC","status":"Sealed","isSelected":"N","availableActions":[]},{"packageId":"1717924094","workflowStatus":"Approved","creationDateFormatted":"Dec 4 2025, 06:50:42 AM","masterPackageId":"DUMMY-PKG","description":"DUMMY-PKG DESC","status":"Sealed","isSelected":"N","availableActions":[]}],"recentDeployments":[{"packageId":"1634771774","dateDeployedFormatted":"Dec 4 2025, 06:28:37 AM","masterPackageId":"GS_PKG","description":"This is test by gs 2","targetDefinition":""}],"workflowSummary":[{"targetDefinition":"C2M-QA","workflowType":"DEFAULT","statusDescription":"Submitted for Review","colorCode":"#1CAC78","iterimFlag":"W","count":1,"refKey":"DEFAULTSUBMITTEDWC2M-QA","migrationRequests":[{"packageId":"9091624561","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 19 2025, 12:30:26 PM","masterPackageId":"TEST3124003","description":"123123123","targetDefinition":"C2M-QA","isSelected":"Y"},{"packageId":"5895866950","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 18 2025, 07:07:48 AM","masterPackageId":"DEMO_PKG","description":"DEMO_PKG Desc","targetDefinition":"C2M-QA","isSelected":"N"},{"packageId":"3202000112","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 5 2025, 02:51:40 AM","masterPackageId":"GS_PKG-2773248681.C2MC","description":"This is test by gs 2 C2MC","targetDefinition":"C2M-QA","isSelected":"N"},{"packageId":"1333684557","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 24 2025, 06:25:48 AM","masterPackageId":"DUMMY-PKG1","description":"DUMMY-PKG1 desc","targetDefinition":"C2M-QA","isSelected":"N"}],"availableActions":[{"outcomeStatus":"REJECTED","actionDisplayText":"Reject","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"},{"outcomeStatus":"APPROVED","actionDisplayText":"Approve","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"}]},{"targetDefinition":"CCS-PRT","workflowType":"DEFAULT","statusDescription":"Submitted for Review","colorCode":"#1CAC78","iterimFlag":"W","count":1,"refKey":"DEFAULTSUBMITTEDWCCS-PRT","migrationRequests":[{"packageId":"3495180756","workflowStatus":"Submitted for Review","requestDateFormatted":"Nov 20 2025, 11:44:41 AM","masterPackageId":"DEMP1","description":"demo","targetDefinition":"CCS-PRT","isSelected":"N"}],"availableActions":[{"outcomeStatus":"REJECTED","actionDisplayText":"Reject","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"},{"outcomeStatus":"APPROVED","actionDisplayText":"Approve","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"}]}],"workflowComments":"i am rejecting it for nooooow","transactionType":"WORKFLOW","workflowStatus":"REJECTED","workflowRefKey":"DEFAULTSUBMITTEDWC2M-QA"}

# response

{
"type": "landingBean",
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
"threadNumber": 832
},
"uiMessages": [],
"automationOnlyFlag": "N",
"edmsOwner": false,
"environmentSizes": [],
"myPackages": [],
"recentDeployments": [],
"targetDefinitionInfoListWork": [],
"workflowSummary": []
}

# API archive request:

https://demo1001.myceli.com/mmmWeb/app/landingMaint/write

# post data :

{"type":"landingBean","allowMaintain":false,"duplicationRequest":false,"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"uiMessages":[],"automationOnlyFlag":"N","edmsOwner":true,"environmentSizes":[],"myPackages":[{"packageId":"2367947275","workflowStatus":"","creationDateFormatted":"Jan 2 2026, 07:34:34 AM","masterPackageId":"TEST22","description":"for archive","status":"Pending","isSelected":"Y","availableActions":[]},{"packageId":"1333684557","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 24 2025, 06:25:48 AM","masterPackageId":"DUMMY-PKG1","description":"DUMMY-PKG1 desc","status":"Sealed","isSelected":"N","availableActions":[]},{"packageId":"9091624561","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 19 2025, 12:30:26 PM","masterPackageId":"TEST3124003","description":"123123123","status":"Pending","isSelected":"N","availableActions":[]},{"packageId":"5895866950","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 18 2025, 07:07:48 AM","masterPackageId":"DEMO_PKG","description":"DEMO_PKG Desc","status":"Sealed","isSelected":"N","availableActions":[]},{"packageId":"3202000112","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 5 2025, 02:51:40 AM","masterPackageId":"GS_PKG-2773248681.C2MC","description":"This is test by gs 2 C2MC","status":"Sealed","isSelected":"N","availableActions":[]},{"packageId":"1717924094","workflowStatus":"Approved","creationDateFormatted":"Dec 4 2025, 06:50:42 AM","masterPackageId":"DUMMY-PKG","description":"DUMMY-PKG DESC","status":"Sealed","isSelected":"N","availableActions":[]}],"recentDeployments":[{"packageId":"1634771774","dateDeployedFormatted":"Dec 4 2025, 06:28:37 AM","masterPackageId":"GS_PKG","description":"This is test by gs 2","targetDefinition":""}],"workflowSummary":[{"targetDefinition":"CCS-SIT","workflowType":"DEFAULT","statusDescription":"Submitted for Review","colorCode":"#1CAC78","iterimFlag":"W","count":1,"refKey":"DEFAULTSUBMITTEDWCCS-SIT","migrationRequests":[{"packageId":"1728180575","workflowStatus":"Submitted for Review","requestDateFormatted":"Jun 10 2025, 01:04:41 PM","masterPackageId":"ATCO.ME.JUN10.001","description":"Package testing","targetDefinition":"CCS-SIT","isSelected":"N"}],"availableActions":[{"outcomeStatus":"APPROVED","actionDisplayText":"Approve","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"},{"outcomeStatus":"REJECTED","actionDisplayText":"Reject","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"}]},{"targetDefinition":"C2M-QA","workflowType":"DEFAULT","statusDescription":"Submitted for Review","colorCode":"#1CAC78","iterimFlag":"W","count":1,"refKey":"DEFAULTSUBMITTEDWC2M-QA","migrationRequests":[{"packageId":"9091624561","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 19 2025, 12:30:26 PM","masterPackageId":"TEST3124003","description":"123123123","targetDefinition":"C2M-QA","isSelected":"N"},{"packageId":"5895866950","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 18 2025, 07:07:48 AM","masterPackageId":"DEMO_PKG","description":"DEMO_PKG Desc","targetDefinition":"C2M-QA","isSelected":"N"},{"packageId":"3202000112","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 5 2025, 02:51:40 AM","masterPackageId":"GS_PKG-2773248681.C2MC","description":"This is test by gs 2 C2MC","targetDefinition":"C2M-QA","isSelected":"N"},{"packageId":"1333684557","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 24 2025, 06:25:48 AM","masterPackageId":"DUMMY-PKG1","description":"DUMMY-PKG1 desc","targetDefinition":"C2M-QA","isSelected":"N"}],"availableActions":[{"outcomeStatus":"APPROVED","actionDisplayText":"Approve","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"},{"outcomeStatus":"REJECTED","actionDisplayText":"Reject","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"}]},{"targetDefinition":"CCS-PRT","workflowType":"DEFAULT","statusDescription":"Submitted for Review","colorCode":"#1CAC78","iterimFlag":"W","count":1,"refKey":"DEFAULTSUBMITTEDWCCS-PRT","migrationRequests":[{"packageId":"3495180756","workflowStatus":"Submitted for Review","requestDateFormatted":"Nov 20 2025, 11:44:41 AM","masterPackageId":"DEMP1","description":"demo","targetDefinition":"CCS-PRT","isSelected":"N"}],"availableActions":[{"outcomeStatus":"APPROVED","actionDisplayText":"Approve","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"},{"outcomeStatus":"REJECTED","actionDisplayText":"Reject","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"}]}],"packageStatus":"ARCHIVED","transactionType":"PKG_MAINT"}

# response

{
"type": "landingBean",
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
"threadNumber": 827
},
"uiMessages": [],
"automationOnlyFlag": "N",
"edmsOwner": false,
"environmentSizes": [],
"myPackages": [],
"recentDeployments": [],
"targetDefinitionInfoListWork": [],
"workflowSummary": []
}

# API migration request:

https://demo1001.myceli.com/mmmWeb/app/landingMaint/write

# post data : when one package is selected

```json
{
  "type": "landingBean",
  "allowMaintain": false,
  "duplicationRequest": false,
  "requestContext": {
    "isBatch": false,
    "isDebugMode": false,
    "contextUser": "rchavan@myceli.com",
    "environmentTypeMode": "C2M25x"
  },
  "uiMessages": [],
  "automationOnlyFlag": "N",
  "edmsOwner": true,
  "environmentSizes": [],
  "myPackages": [
    {
      "packageId": "1333684557",
      "workflowStatus": "",
      "creationDateFormatted": "Dec 24 2025, 06:25:48 AM",
      "masterPackageId": "DUMMY-PKG1",
      "description": "DUMMY-PKG1 desc",
      "status": "Pending",
      "isSelected": "N",
      "availableActions": []
    },
    {
      "packageId": "9091624561",
      "workflowStatus": "",
      "creationDateFormatted": "Dec 19 2025, 12:30:26 PM",
      "masterPackageId": "TEST3124003",
      "description": "123123123",
      "status": "Pending",
      "isSelected": "N",
      "availableActions": []
    },
    {
      "packageId": "5895866950",
      "workflowStatus": "",
      "creationDateFormatted": "Dec 18 2025, 07:07:48 AM",
      "masterPackageId": "DEMO_PKG",
      "description": "DEMO_PKG Desc",
      "status": "Pending",
      "isSelected": "N",
      "availableActions": []
    },
    {
      "packageId": "3202000112",
      "workflowStatus": "Approved",
      "creationDateFormatted": "Dec 5 2025, 02:51:40 AM",
      "masterPackageId": "GS_PKG-2773248681.C2MC",
      "description": "This is test by gs 2 C2MC",
      "status": "Sealed",
      "isSelected": "Y",
      "availableActions": []
    },
    {
      "packageId": "1717924094",
      "workflowStatus": "Rejected",
      "creationDateFormatted": "Dec 4 2025, 06:50:42 AM",
      "masterPackageId": "DUMMY-PKG",
      "description": "DUMMY-PKG DESC",
      "status": "Pending",
      "isSelected": "N",
      "availableActions": []
    }
  ],
  "recentDeployments": [
    {
      "packageId": "1634771774",
      "dateDeployedFormatted": "Dec 4 2025, 06:28:37 AM",
      "masterPackageId": "GS_PKG",
      "description": "This is test by gs 2",
      "targetDefinition": ""
    }
  ],
  "workflowSummary": [
    {
      "targetDefinition": "CCS-SIT",
      "workflowType": "DEFAULT",
      "statusDescription": "Submitted for Review",
      "colorCode": "#1CAC78",
      "iterimFlag": "W",
      "count": 1,
      "refKey": "DEFAULTSUBMITTEDWCCS-SIT",
      "migrationRequests": [
        {
          "packageId": "1728180575",
          "workflowStatus": "Submitted for Review",
          "requestDateFormatted": "Jun 10 2025, 01:04:41 PM",
          "masterPackageId": "ATCO.ME.JUN10.001",
          "description": "Package testing",
          "targetDefinition": "CCS-SIT",
          "isSelected": "N"
        }
      ],
      "availableActions": [
        {
          "outcomeStatus": "APPROVED",
          "actionDisplayText": "Approve",
          "role": "MIG-APPR-DFLT",
          "colorCode": "#1CAC78"
        },
        {
          "outcomeStatus": "REJECTED",
          "actionDisplayText": "Reject",
          "role": "MIG-APPR-DFLT",
          "colorCode": "#1CAC78"
        }
      ]
    },
    {
      "targetDefinition": "CCS-PRT",
      "workflowType": "DEFAULT",
      "statusDescription": "Submitted for Review",
      "colorCode": "#1CAC78",
      "iterimFlag": "W",
      "count": 1,
      "refKey": "DEFAULTSUBMITTEDWCCS-PRT",
      "migrationRequests": [
        {
          "packageId": "3495180756",
          "workflowStatus": "Submitted for Review",
          "requestDateFormatted": "Nov 20 2025, 11:44:41 AM",
          "masterPackageId": "DEMP1",
          "description": "demo",
          "targetDefinition": "CCS-PRT",
          "isSelected": "N"
        }
      ],
      "availableActions": [
        {
          "outcomeStatus": "APPROVED",
          "actionDisplayText": "Approve",
          "role": "MIG-APPR-DFLT",
          "colorCode": "#1CAC78"
        },
        {
          "outcomeStatus": "REJECTED",
          "actionDisplayText": "Reject",
          "role": "MIG-APPR-DFLT",
          "colorCode": "#1CAC78"
        }
      ]
    }
  ],
  "migrationRequestTarget": "C2M-QA",
  "migrationRequestComments": "testing....",
  "transactionType": "MIG_REQUEST"
}
```

## response data

```json
{
  "type": "landingBean",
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
    "threadNumber": 888
  },
  "uiMessages": [],
  "automationOnlyFlag": "N",
  "edmsOwner": true,
  "environmentSizes": [],
  "myPackages": [
    {
      "packageId": "1333684557",
      "workflowStatus": "",
      "creationDateFormatted": "Dec 24 2025, 06:25:48 AM",
      "masterPackageId": "DUMMY-PKG1",
      "description": "DUMMY-PKG1 desc",
      "status": "Pending",
      "isSelected": "N",
      "availableActions": []
    },
    {
      "packageId": "9091624561",
      "workflowStatus": "",
      "creationDateFormatted": "Dec 19 2025, 12:30:26 PM",
      "masterPackageId": "TEST3124003",
      "description": "123123123",
      "status": "Pending",
      "isSelected": "N",
      "availableActions": []
    },
    {
      "packageId": "5895866950",
      "workflowStatus": "",
      "creationDateFormatted": "Dec 18 2025, 07:07:48 AM",
      "masterPackageId": "DEMO_PKG",
      "description": "DEMO_PKG Desc",
      "status": "Pending",
      "isSelected": "N",
      "availableActions": []
    },
    {
      "packageId": "3202000112",
      "workflowStatus": "Submitted for Review",
      "creationDateFormatted": "Dec 5 2025, 02:51:40 AM",
      "masterPackageId": "GS_PKG-2773248681.C2MC",
      "description": "This is test by gs 2 C2MC",
      "status": "Sealed",
      "isSelected": "N",
      "availableActions": []
    },
    {
      "packageId": "1717924094",
      "workflowStatus": "Rejected",
      "creationDateFormatted": "Dec 4 2025, 06:50:42 AM",
      "masterPackageId": "DUMMY-PKG",
      "description": "DUMMY-PKG DESC",
      "status": "Pending",
      "isSelected": "N",
      "availableActions": []
    }
  ],
  "recentDeployments": [
    {
      "packageId": "1634771774",
      "dateDeployedFormatted": "Dec 4 2025, 06:28:37 AM",
      "masterPackageId": "GS_PKG",
      "description": "This is test by gs 2",
      "targetDefinition": ""
    }
  ],
  "targetDefinitionInfoListWork": [
    {
      "targetDefinition": "C2M-QA",
      "targetDefinitionDisplayText": "C2M QA"
    },
    {
      "targetDefinition": "CCS-PRT",
      "targetDefinitionDisplayText": "CCS Pre-Release Testing"
    },
    {
      "targetDefinition": "CCS-SIT",
      "targetDefinitionDisplayText": "CCS System Integration Testing"
    },
    {
      "targetDefinition": "MAX-PRT",
      "targetDefinitionDisplayText": "Maximo PRT"
    },
    {
      "targetDefinition": "OIC-PRT",
      "targetDefinitionDisplayText": "OIC PRT"
    },
    {
      "targetDefinition": "CC_TEST_GS_PIPELINE",
      "targetDefinitionDisplayText": "pipeline for cc test"
    }
  ],
  "workflowSummary": [
    {
      "targetDefinition": "CCS-SIT",
      "workflowType": "DEFAULT",
      "statusDescription": "Submitted for Review",
      "colorCode": "#1CAC78",
      "iterimFlag": "W",
      "count": 1,
      "refKey": "DEFAULTSUBMITTEDWCCS-SIT",
      "migrationRequests": [
        {
          "packageId": "1728180575",
          "workflowStatus": "Submitted for Review",
          "requestDateFormatted": "Jun 10 2025, 01:04:41 PM",
          "masterPackageId": "ATCO.ME.JUN10.001",
          "description": "Package testing",
          "targetDefinition": "CCS-SIT",
          "isSelected": "N"
        }
      ],
      "availableActions": [
        {
          "outcomeStatus": "APPROVED",
          "actionDisplayText": "Approve",
          "role": "MIG-APPR-DFLT",
          "colorCode": "#1CAC78"
        },
        {
          "outcomeStatus": "REJECTED",
          "actionDisplayText": "Reject",
          "role": "MIG-APPR-DFLT",
          "colorCode": "#1CAC78"
        }
      ]
    },
    {
      "targetDefinition": "CCS-PRT",
      "workflowType": "DEFAULT",
      "statusDescription": "Submitted for Review",
      "colorCode": "#1CAC78",
      "iterimFlag": "W",
      "count": 1,
      "refKey": "DEFAULTSUBMITTEDWCCS-PRT",
      "migrationRequests": [
        {
          "packageId": "3495180756",
          "workflowStatus": "Submitted for Review",
          "requestDateFormatted": "Nov 20 2025, 11:44:41 AM",
          "masterPackageId": "DEMP1",
          "description": "demo",
          "targetDefinition": "CCS-PRT",
          "isSelected": "N"
        }
      ],
      "availableActions": [
        {
          "outcomeStatus": "APPROVED",
          "actionDisplayText": "Approve",
          "role": "MIG-APPR-DFLT",
          "colorCode": "#1CAC78"
        },
        {
          "outcomeStatus": "REJECTED",
          "actionDisplayText": "Reject",
          "role": "MIG-APPR-DFLT",
          "colorCode": "#1CAC78"
        }
      ]
    },
    {
      "targetDefinition": "C2M-QA",
      "workflowType": "DEFAULT",
      "statusDescription": "Submitted for Review",
      "colorCode": "#1CAC78",
      "iterimFlag": "W",
      "count": 1,
      "refKey": "DEFAULTSUBMITTEDWC2M-QA",
      "migrationRequests": [
        {
          "packageId": "3202000112",
          "workflowStatus": "Submitted for Review",
          "requestDateFormatted": "Dec 5 2025, 02:51:40 AM",
          "masterPackageId": "GS_PKG-2773248681.C2MC",
          "description": "This is test by gs 2 C2MC",
          "targetDefinition": "C2M-QA",
          "isSelected": "N"
        }
      ],
      "availableActions": [
        {
          "outcomeStatus": "APPROVED",
          "actionDisplayText": "Approve",
          "role": "MIG-APPR-DFLT",
          "colorCode": "#1CAC78"
        },
        {
          "outcomeStatus": "REJECTED",
          "actionDisplayText": "Reject",
          "role": "MIG-APPR-DFLT",
          "colorCode": "#1CAC78"
        }
      ]
    }
  ]
}
```

# post data : when multiple packages are selected

```
{"type":"landingBean","allowMaintain":false,"duplicationRequest":false,"requestContext":{"isBatch":false,"isDebugMode":false,"contextUser":"rchavan@myceli.com","environmentTypeMode":"C2M25x"},"uiMessages":[],"automationOnlyFlag":"N","edmsOwner":true,"environmentSizes":[],"myPackages":[{"packageId":"1333684557","workflowStatus":"","creationDateFormatted":"Dec 24 2025, 06:25:48 AM","masterPackageId":"DUMMY-PKG1","description":"DUMMY-PKG1 desc","status":"Pending","isSelected":"N","availableActions":[]},{"packageId":"9091624561","workflowStatus":"","creationDateFormatted":"Dec 19 2025, 12:30:26 PM","masterPackageId":"TEST3124003","description":"123123123","status":"Pending","isSelected":"N","availableActions":[]},{"packageId":"5895866950","workflowStatus":"","creationDateFormatted":"Dec 18 2025, 07:07:48 AM","masterPackageId":"DEMO_PKG","description":"DEMO_PKG Desc","status":"Pending","isSelected":"N","availableActions":[]},{"packageId":"3202000112","workflowStatus":"Submitted for Review","creationDateFormatted":"Dec 5 2025, 02:51:40 AM","masterPackageId":"GS_PKG-2773248681.C2MC","description":"This is test by gs 2 C2MC","status":"Sealed","isSelected":"Y","availableActions":[]},{"packageId":"1717924094","workflowStatus":"Rejected","creationDateFormatted":"Dec 4 2025, 06:50:42 AM","masterPackageId":"DUMMY-PKG","description":"DUMMY-PKG DESC","status":"Pending","isSelected":"Y","availableActions":[]}],"recentDeployments":[{"packageId":"1634771774","dateDeployedFormatted":"Dec 4 2025, 06:28:37 AM","masterPackageId":"GS_PKG","description":"This is test by gs 2","targetDefinition":""}],"workflowSummary":[{"targetDefinition":"CCS-SIT","workflowType":"DEFAULT","statusDescription":"Submitted for Review","colorCode":"#1CAC78","iterimFlag":"W","count":1,"refKey":"DEFAULTSUBMITTEDWCCS-SIT","migrationRequests":[{"packageId":"1728180575","workflowStatus":"Submitted for Review","requestDateFormatted":"Jun 10 2025, 01:04:41 PM","masterPackageId":"ATCO.ME.JUN10.001","description":"Package testing","targetDefinition":"CCS-SIT","isSelected":"N"}],"availableActions":[{"outcomeStatus":"APPROVED","actionDisplayText":"Approve","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"},{"outcomeStatus":"REJECTED","actionDisplayText":"Reject","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"}]},{"targetDefinition":"CCS-PRT","workflowType":"DEFAULT","statusDescription":"Submitted for Review","colorCode":"#1CAC78","iterimFlag":"W","count":1,"refKey":"DEFAULTSUBMITTEDWCCS-PRT","migrationRequests":[{"packageId":"3495180756","workflowStatus":"Submitted for Review","requestDateFormatted":"Nov 20 2025, 11:44:41 AM","masterPackageId":"DEMP1","description":"demo","targetDefinition":"CCS-PRT","isSelected":"N"}],"availableActions":[{"outcomeStatus":"APPROVED","actionDisplayText":"Approve","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"},{"outcomeStatus":"REJECTED","actionDisplayText":"Reject","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"}]},{"targetDefinition":"C2M-QA","workflowType":"DEFAULT","statusDescription":"Submitted for Review","colorCode":"#1CAC78","iterimFlag":"W","count":1,"refKey":"DEFAULTSUBMITTEDWC2M-QA","migrationRequests":[{"packageId":"3202000112","workflowStatus":"Submitted for Review","requestDateFormatted":"Dec 5 2025, 02:51:40 AM","masterPackageId":"GS_PKG-2773248681.C2MC","description":"This is test by gs 2 C2MC","targetDefinition":"C2M-QA","isSelected":"N"}],"availableActions":[{"outcomeStatus":"APPROVED","actionDisplayText":"Approve","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"},{"outcomeStatus":"REJECTED","actionDisplayText":"Reject","role":"MIG-APPR-DFLT","colorCode":"#1CAC78"}]}],"migrationRequestTarget":"C2M-QA","migrationRequestComments":"dfsewerwefsdf","transactionType":"MIG_REQUEST"}
```

# response : when multiple packages are selected

```
{
    "type": "landingBean",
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
    "automationOnlyFlag": "N",
    "edmsOwner": false,
    "environmentSizes": [],
    "myPackages": [],
    "recentDeployments": [],
    "targetDefinitionInfoListWork": [],
    "workflowSummary": []
}
```

# response : when error happens

```
{
    "type": "landingBean",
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
        "serverMessage": "Cannot create Migration Request for Package: GS_PKG-2773248681.C2MC.",
        "threadNumber": 889
    },
    "uiMessages": [],
    "automationOnlyFlag": "N",
    "edmsOwner": false,
    "environmentSizes": [],
    "myPackages": [],
    "recentDeployments": [],
    "targetDefinitionInfoListWork": [],
    "workflowSummary": []
}

```
