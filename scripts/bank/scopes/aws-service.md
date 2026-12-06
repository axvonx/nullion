# Scope: Name an AWS service
id: aws-service · by: claude (draft: the owner may veto any line)

A named Amazon Web Services product or service, current or retired, that AWS itself sells or offers under its own brand: compute, storage, databases, networking, analytics, machine learning, developer tools, security, management, application integration and end-user or specialty services. The name may be given with or without an "Amazon" or "AWS" prefix (Amazon S3, S3, AWS Lambda, Lambda). Features inside a service and third-party marketplace products are not services.

## Sub-kinds
- compute and containers: EC2, Lambda, ECS, EKS, Fargate, Batch, Lightsail, Elastic Beanstalk, App Runner
- storage: S3, EBS, EFS, FSx, Glacier, Storage Gateway, AWS Backup
- databases: DynamoDB, RDS, Aurora, Redshift, ElastiCache, DocumentDB, Neptune, Timestream, QLDB
- networking and content delivery: VPC, Route 53, CloudFront, API Gateway, Direct Connect, Global Accelerator, Elastic Load Balancing
- security, identity and compliance: IAM, KMS, Cognito, GuardDuty, WAF, Shield, Secrets Manager, Inspector
- analytics and integration: Athena, Kinesis, EMR, Glue, SQS, SNS, EventBridge, Step Functions
- machine learning and AI: SageMaker, Rekognition, Comprehend, Polly, Bedrock, Textract, Lex
- developer and management tools: CloudFormation, CloudWatch, CloudTrail, CodeBuild, CodePipeline, CodeCommit, Systems Manager, X-Ray
- end-user, IoT and specialty services: WorkSpaces, Connect, Chime, IoT Core, Braket, Ground Station, RoboMaker
- retired services: SimpleDB, Cloud9, CodeStar, Elastic Transcoder, Data Pipeline, Snowball Edge's predecessor-era offerings still named by AWS

## In
- Any AWS-branded product or service, current or retired, by its short or full name.
- "Amazon X" and "AWS X" forms count the same as the bare name (Amazon Athena, AWS Athena, Athena).
- Services that AWS launched as separate products inside a family, such as Aurora, RDS, Fargate, ECS and EKS, each counted in its own right.
- Hardware-backed offerings that AWS sells as a named service (Snowball, Outposts, Snowmobile).

## Out
- Features, modes and components inside a service (S3 Select, Lambda layers, DynamoDB Streams, EC2 Auto Scaling groups, S3 Glacier storage class as a bare feature).
- Third-party products sold through AWS Marketplace.
- Open-source projects AWS publishes but does not run as a service (Firecracker, Bottlerocket, AWS CDK, AWS CLI, SDKs).
- Instance types, API calls, resource types and config names (t3.micro, PutObject, AWS::S3::Bucket).
- Other clouds' equivalents (Azure Functions, Google BigQuery) and Amazon's non-AWS businesses (Prime Video, Alexa as a consumer product, Kindle).
- Programs, certifications and events (AWS Partner Network, re:Invent, Solutions Architect exam).

## Examples
- off-by-one: S3, EC2, Lambda, DynamoDB, RDS
- npe: SQS, SNS, CloudFront, Route 53, IAM, CloudWatch
- leak: Redshift, Kinesis, Fargate, Cognito, Athena, Elastic Beanstalk
- race: Glue, Step Functions, EventBridge, GuardDuty, Systems Manager, Direct Connect
- heisenbug: Braket, Ground Station, QLDB, SimpleDB, Cloud9, Elastic Transcoder
