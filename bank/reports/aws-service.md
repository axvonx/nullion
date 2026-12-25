# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: AWS, Amazon.

## aws-service

231 candidates; 131 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Detective ⚠ counts said off-by-one | 1 | 90 | 346 | 1.00 | race | judge (override) | race | — |
| EC2 | 3 | 127 | 202 | 0.99 | off-by-one | counts | off-by-one | — |
| Mechanical Turk ⚠ counts said npe | 0 | 76 | 291 | 0.80 | race | judge (override) | race | — |
| Connect ⚠ counts said npe | 2 | 9 | 166 | 0.79 | race | judge (override) | race | — |
| Lambda | 0 | 37 | 99 | 0.67 | npe | counts | off-by-one | — |
| Translate | 1 | 4 | 81 | 0.67 | npe | counts | leak | — |
| Personalize ⚠ counts said npe | 0 | 13 | 228 | 0.64 | race | judge (override) | race | — |
| Forecast ⚠ counts said npe | 0 | 20 | 51 | 0.57 | race | judge (override) | race | — |
| S3 | 0 | 20 | 47 | 0.57 | npe | counts | off-by-one | — |
| Organizations | 0 | 6 | 126 | 0.54 | leak | counts | leak | — |
| SageMaker | 0 | 25 | 20 | 0.52 | leak | counts | leak | — |
| Transfer Family | 0 | 3 | 163 | 0.50 | leak | counts | race | — |
| RDS | 1 | 5 | 3 | 0.47 | off-by-one | judge | off-by-one | — |
| Budgets | 0 | 3 | 70 | 0.44 | leak | counts | race | — |
| Batch | 0 | 3 | 55 | 0.42 | leak | counts | leak | — |
| IoT Core | 0 | 11 | 8 | 0.39 | leak | counts | leak | — |
| IAM | 0 | 5 | 18 | 0.38 | leak | counts | npe | — |
| Redshift | 0 | 14 | 5 | 0.38 | leak | counts | leak | — |
| Rekognition | 0 | 5 | 15 | 0.37 | leak | counts | leak | — |
| Bedrock | 0 | 4 | 19 | 0.37 | leak | counts | npe | — |
| AWS Chatbot ⚠ counts said leak | 0 | 4 | 19 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Artifact | 0 | 2 | 36 | 0.37 | leak | counts | race | — |
| EMR | 0 | 7 | 9 | 0.36 | leak | judge | leak | — |
| Amazon Connect Wisdom ⚠ counts said leak | 0 | 4 | 11 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Braket | 0 | 1 | 31 | 0.32 | race | counts | heisenbug | — |
| Comprehend | 0 | 2 | 18 | 0.32 | race | counts | leak | — |
| Supply Chain | 0 | 3 | 11 | 0.31 | race | counts | heisenbug | — |
| Auto Scaling | 0 | 3 | 11 | 0.31 | race | counts | leak | — |
| DynamoDB | 0 | 5 | 6 | 0.31 | off-by-one | judge | off-by-one | — |
| Deadline Cloud | 0 | 2 | 15 | 0.31 | race | counts | heisenbug | — |
| EKS | 0 | 4 | 7 | 0.30 | npe | judge | npe | — |
| KMS | 0 | 2 | 14 | 0.30 | race | counts | leak | — |
| ECS ⚠ counts said race | 0 | 2 | 13 | 0.30 | npe | judge (override) | npe | — |
| Amplify | 0 | 1 | 21 | 0.29 | race | counts | leak | — |
| Greengrass | 0 | 3 | 7 | 0.28 | race | judge | race | — |
| Neptune | 0 | 4 | 5 | 0.28 | leak | judge | leak | — |
| SQS | 0 | 6 | 2 | 0.26 | npe | judge | npe | — |
| Lex | 0 | 3 | 4 | 0.25 | leak | judge | leak | — |
| Comprehend Medical | 0 | 2 | 5 | 0.23 | heisenbug | judge | heisenbug | — |
| Step Functions | 0 | 1 | 8 | 0.23 | race | judge | race | — |
| Textract | 0 | 2 | 4 | 0.22 | leak | judge | leak | — |
| Amazon Aurora | 0 | 2 | 4 | 0.22 | npe | judge | npe | — |
| Transcribe | 0 | 1 | 7 | 0.22 | leak | judge | leak | — |
| Managed Blockchain | 0 | 3 | 2 | 0.21 | heisenbug | judge | heisenbug | — |
| DAX | 1 | 0 | 0 | 0.20 | race | judge | race | — |
| Athena | 0 | 1 | 4 | 0.18 | leak | judge | leak | — |
| Kinesis | 0 | 3 | 1 | 0.18 | leak | judge | leak | — |
| Glue | 0 | 1 | 3 | 0.17 | race | judge | race | — |
| Amazon Machine Learning | 0 | 1 | 3 | 0.17 | heisenbug | judge | heisenbug | — |
| WorkSpaces | 0 | 0 | 7 | 0.15 | leak | judge | leak | — |
| ACM | 0 | 0 | 7 | 0.15 | leak | judge | leak | — |
| Data Pipeline | 0 | 0 | 7 | 0.15 | heisenbug | judge | heisenbug | — |
| Amazon Bedrock AgentCore | 0 | 1 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| Shield | 0 | 0 | 6 | 0.14 | leak | judge | leak | — |
| EBS | 0 | 0 | 5 | 0.13 | npe | judge | npe | — |
| SES | 0 | 0 | 5 | 0.13 | leak | judge | leak | — |
| Compute Optimizer | 0 | 0 | 5 | 0.13 | race | judge | race | — |
| Data Exchange | 0 | 0 | 5 | 0.13 | race | judge | race | — |
| Fargate | 0 | 0 | 5 | 0.13 | leak | judge | leak | — |
| SimpleDB | 0 | 3 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| CloudTrail | 0 | 0 | 4 | 0.12 | leak | judge | leak | — |
| Polly | 0 | 0 | 4 | 0.12 | leak | judge | leak | — |
| Pinpoint | 0 | 0 | 4 | 0.12 | race | judge | race | — |
| Direct Connect | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| Managed Grafana | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| Serverless Application Repository | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| CloudWatch | 0 | 0 | 3 | 0.10 | npe | judge | npe | — |
| ElastiCache | 0 | 0 | 3 | 0.10 | leak | judge | leak | — |
| AWS Signer | 0 | 0 | 3 | 0.10 | heisenbug | judge | heisenbug | — |
| API Gateway | 0 | 0 | 2 | 0.08 | npe | judge | npe | — |
| DocumentDB | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| Backup | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| Systems Manager | 0 | 0 | 2 | 0.08 | race | judge | race | — |
| WAF | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| Ground Station | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Kendra | 0 | 0 | 2 | 0.08 | race | judge | race | — |
| AWS Network Manager | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Cognito | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Glacier | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Inspector | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Managed Streaming for Apache Kafka | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| MemoryDB | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Simple Workflow Service | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Timestream | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| AWS IoT Analytics | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| AWS RoboMaker | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Kinesis Data Analytics | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| SNS | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| CloudFormation | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| OpenSearch Service | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| QuickSight | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| DataSync | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Macie | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Security Hub | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Snowball | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| X-Ray | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Entity Resolution | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| HealthLake | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Keyspaces | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Location Service | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| MediaConvert | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Omics | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Proton | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Amazon Fraud Detector | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Amazon Verified Permissions | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Amazon VPC | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Amazon OpenSearch Serverless | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| CloudFront ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Route 53 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Elastic Load Balancing ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Elastic Beanstalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Secrets Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ECR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FSx ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lightsail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CodeBuild ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CodeCommit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CodeDeploy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CodePipeline ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Firehose ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EventBridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GuardDuty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Private CA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| App Mesh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| App Runner ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AppStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AppSync ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Audit Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CloudHSM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CodeArtifact ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Config ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Control Tower ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cost Explorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Database Migration Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Device Farm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Directory Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Firewall Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GameLift ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Global Accelerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IAM Identity Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lake Formation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Migration Hub ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amazon MQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Network Firewall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Outposts ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Resource Access Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Service Catalog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Storage Gateway ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Trusted Advisor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WorkMail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cloud9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clean Rooms ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cloud Directory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CloudSearch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CodeCatalyst ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CodeGuru ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DataZone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DevOps Guru ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aurora DSQL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elastic Disaster Recovery ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fault Injection Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Image Builder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IoT FleetWise ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IoT SiteWise ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IoT TwinMaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IoT Things Graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interactive Video Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kinesis Video Streams ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| License Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lookout for Equipment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mainframe Modernization ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaConnect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaLive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaPackage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaStore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTailor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Application Migration Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Managed Workflows for Apache Airflow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Payment Cryptography ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parallel Computing Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Managed Service for Prometheus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Resilience Hub ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Security Lake ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cloud Map ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VPC Lattice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wickr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WorkDocs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IAM Access Analyzer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AWS AppConfig ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amazon AppFlow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AWS B2B Data Interchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWS CodeStar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon FinSpace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWS HealthImaging ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWS IoT Events ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon Lookout for Metrics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon Lookout for Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon Nimble Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWS OpsWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AWS Panorama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon Q Business ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amazon QLDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWS Migration Hub Refactor Spaces ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWS SimSpace Weaver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon Connect Voice ID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Application Auto Scaling ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Security Token Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AppFabric ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Application Discovery Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Application Insights ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Application Signals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Application Cost Profiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Billing Conductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DataBrew ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Import/Export ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Monitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Launch Wizard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elastic Transcoder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snowmobile | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Nova Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon EMR Serverless ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon CloudWatch Evidently ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWS IoT Wireless ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon Redshift Serverless ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWS Resource Explorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon Route 53 Application Recovery Controller ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AWS Well-Architected Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon WorkSpaces Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon WorkSpaces Thin Client ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): ECS (counts said race, now npe), Connect (counts said npe, now race), Detective (counts said off-by-one, now race), Mechanical Turk (counts said npe, now race), Forecast (counts said npe, now race), Personalize (counts said npe, now race), AWS Chatbot (counts said leak, now heisenbug), Amazon Connect Wisdom (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 00:03 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/aws-service.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Snowmobile; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/aws-service.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 402, pass B kept 368 of 2211 harvested lines |
| obvious coverage | PASS | 32/32 obvious answers accepted |
| head recall | PASS | head 29/29 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 147/161 (91%); 0 Inbox-only, 14 added to the Inbox; misses: Wavelength, Snowcone, Transit Gateway, PrivateLink, Amazon Q, DeepRacer, DeepLens, CloudShell, Sumerian, Honeycode, Alexa for Business, CodeWhisperer ... (design/recall/aws-service-probe.md) |
| link coverage | WARN | 30/223 answers have an article (30 found now) (13%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 223 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 16 | 16 |
| Memory leak | 54 | 54 |
| Race condition | 97 | 97 |
| Heisenbug | 52 | 52 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 22.

Source gaps (report only, adopting a source is the owner's call): 14 listed answers the bank lacks; 30 proposed sources exist (design/source-audit/aws-service.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Snowmobile**: oddity: AWS Snowmobile was a 45-foot truck-hauled shipping container that carried up to 100 PB of data to AWS, unveiled by driving the truck onstage at re:Invent 2016.
- **Works on my machine: none**: No candidate passes all three tests: the famous ones (Braket, Cloud9, Snowball, SimpleDB) are sincere answers for a tech-literate player or only mid-depth, and none is a known in-joke or shibboleth.

Contenders:

- Bit Flip: Mechanical Turk: first: Amazon Mechanical Turk launched in November 2005, before S3, and is named after the 18th-century chess automaton that secretly hid a human player, which Bezos echoed by calling it 'artificial artificial intelligence'.
- Bit Flip: Import/Export: oddity: AWS Import/Export, launched in 2009, let customers mail physical hard drives to Amazon to load data into S3, an official sneakernet that preceded Snowball.
- Works on my machine: Mechanical Turk: Named after the 1770 fake chess automaton and sold as 'artificial artificial intelligence', so clever players like to type it, but many tech-literate players would give it sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## aws-service
_Name an AWS service_

Works on my machine:
- [ ] Braket
- [ ] SimpleDB
- [ ] Snowball
- [ ] Cloud9
- [ ] Mechanical Turk
- [ ] Amazon SimpleDB
- [ ] Amazon Braket
- [ ] AWS Cloud9
- [ ] Ground Station
- [ ] other: 

Bit Flip:
- [ ] Ground Station
- [ ] Mechanical Turk
- [ ] Fault Injection Service
- [ ] Braket
- [ ] Cloud Directory
- [ ] AWS Ground Station
- [ ] AWS SimSpace Weaver
- [ ] Amazon QLDB
- [ ] SimSpace Weaver
- [ ] IoT Things Graph
- [ ] Nimble Studio
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 16 |
| harvest | done | 2 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 45 |
| merge | done | 32 |
| aliases | done | 43 |
| recall | done | 81 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): AWS Resource Explorer, Amazon Route 53 Application Recovery Controller, AWS Wavelength, AWS Snowcone, Amazon Q, AWS DeepRacer, AWS DeepLens, AWS CloudShell, Amazon Sumerian, Amazon Honeycode, Alexa for Business, Amazon CodeWhisperer, AWS CloudEndure, Amazon Elastic Inference.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/aws-service.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:42 UTC (Sonnet; its 31 unsure to Opus, which answered 24; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (92): AWS IoT Wireless, AWS Transit Gateway, AWS PrivateLink, AWS Client VPN, AWS Cloud WAN, AWS Console Mobile Application, AWS DeepComposer, AWS DevOps Agent, AWS Elemental Conductor, AWS Elemental Delta, AWS Elemental Link, AWS Elemental Live, AWS Elemental Server, AWS IQ, AWS Infrastructure Composer, AWS IoT 1-Click, AWS Local Zones, AWS Managed Services, AWS Management Console, AWS Mobile Hub, AWS Pricing Calculator, AWS Schema Conversion Tool, AWS Security Agent, AWS Thinkbox Deadline, AWS Transform, AWS Verified Access, AWS re:Post Private, Alexa Top Sites, Alexa Web Information Service, Amazon DCV, Amazon DevPay, Amazon EKS Anywhere, Amazon Flexible Payments Service, Amazon Fulfillment Web Service, Amazon Mobile Analytics, Amazon Monitron, Amazon SageMaker Studio Lab, Kiro, PartyRock, Red Hat OpenShift Service on AWS, VMware Cloud on AWS, AWS App Studio, AWS App2Container, AWS Billing and Cost Management, AWS Blockchain Templates, AWS Cloud Control API, AWS Data Transfer Terminal, AWS Deep Learning AMIs, AWS Deep Learning Containers, AWS Elemental Inference, AWS Health, AWS HealthScribe, AWS Incident Detection and Response, AWS Interconnect, AWS IoT Device Defender, AWS IoT Device Management, AWS IoT ExpressLink, AWS MCP Server, AWS Marketplace, AWS Microservice Extractor for .NET, AWS Private 5G, AWS Private Certificate Authority, AWS RTB Fabric, AWS Resource Groups, AWS Security Incident Response, AWS Snow Family, AWS Support, AWS Telco Network Builder, AWS User Notifications, Amazon Augmented AI, Amazon Application Recovery Controller, Amazon Chime SDK, Amazon Connect Decisions, Amazon Connect Health, Amazon Connect Talent, Amazon Data Lifecycle Manager, Amazon EC2 Image Builder, Amazon Elastic VMware Service, Amazon GameLift Streams, Amazon Linux, Amazon Managed Service for Apache Flink, Amazon Nova, Amazon PartyRock, Amazon Simple Workflow Service, Amazon WorkSpaces Core, Amazon WorkSpaces Secure Browser, AWS OpsWorks Stacks, AWS OpsWorks for Chef Automate, AWS OpsWorks for Puppet Enterprise, Oracle Database@AWS, AWS Service Quotas, AWS Site-to-Site VPN.
- Folded into an existing answer as an alias (14): Amazon EMR Serverless -> EMR, Amazon OpenSearch Serverless -> OpenSearch Service, Amazon Redshift Serverless -> Redshift, AWS Snowball Edge -> Snowball, Amazon Quick Suite -> QuickSight, AWS Transform MGN -> Application Migration Service, Amazon Connect Customer -> Connect, Amazon Elastic Block Store -> EBS, Amazon GameLift Servers -> GameLift, Amazon Q Developer in chat applications -> AWS Chatbot, Amazon SageMaker AI -> SageMaker, Amazon WorkSpaces Applications -> AppStream, AWS Application Composer -> AWS Infrastructure Composer, AWS Personal Health Dashboard -> AWS Health.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/aws-service.md: 34.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
