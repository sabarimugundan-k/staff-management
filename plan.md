=========================================================
GREEN ERA CRM & MANAGEMENT COMMAND CENTER
=========================================================

Document Information
---------------------------------------------------------

Document Name:
Green Era CRM & Management Command Center

Version:
1.0

Status:
Planning Phase

Organization:
Green Era Recyclers

Project Type:
CRM + KPI Management + Operations Management Platform

Prepared For:
Green Era Recyclers

---------------------------------------------------------


=========================================================
1. PROJECT OVERVIEW
=========================================================

Green Era CRM & Management Command Center is a centralized
management platform designed specifically for an
E-Waste Recycling Organization.

The platform is designed to provide complete visibility,
accountability, communication, performance monitoring,
business development tracking, compliance management,
and operational monitoring across the organization.

Unlike a traditional ERP system, this platform focuses
on management-level operations rather than worker-level
activities.

The system acts as a central command center where
the Super Admin can monitor every department,
track KPIs, assign tasks, and monitor business
performance in real time.

The system is intended to become the primary
management platform of Green Era Recyclers.


=========================================================
2. PROJECT VISION
=========================================================

To create a centralized command-and-control platform
that enables the management team of Green Era
Recyclers to:

• Manage departmental activities
• Monitor KPI-driven performance
• Track organizational growth
• Improve accountability
• Manage business acquisition pipelines
• Monitor stock movement
• Ensure compliance obligations
• Maintain complete operational visibility

The system should provide a single source of truth
for the entire organization.


=========================================================
3. CORE PHILOSOPHY
=========================================================

At any point in time, the system should answer
the following questions:

1. Who is responsible?

2. What are they working on?

3. What is the current status?

4. How well are they performing?

5. What opportunities are available?

6. What stock is currently available?

7. What compliance obligations exist?

8. What payments are pending?

9. What projects are running?

10. What requires management attention?


=========================================================
4. BUSINESS OBJECTIVES
=========================================================

The platform should help Green Era:

• Improve accountability

• Increase transparency

• Improve task tracking

• Monitor KPI achievement

• Improve lead conversion

• Improve stock visibility

• Improve compliance monitoring

• Improve inter-department communication

• Centralize reporting

• Support management decision-making

• Create a scalable operational framework


=========================================================
5. BUSINESS RULES
=========================================================

---------------------------------------------------------
Rule 1
---------------------------------------------------------

This system is intended only for management-level
and department-level users.

The platform is NOT intended for:

• Warehouse Workers
• Drivers
• Technicians
• Operators
• End-Level Staff

These personnel may be referenced in records but
will not be primary system users.

---------------------------------------------------------
Rule 2
---------------------------------------------------------

Every department may contain multiple users.

Example:

Operations Department

- Ravi
- Kumar
- Priya
- Arjun

The platform is not limited to one department head
or one incharge.

---------------------------------------------------------
Rule 3
---------------------------------------------------------

The Super Admin is the highest authority
within the platform.

Only the Super Admin can:

• Create Users
• Edit Users
• Delete Users
• Create Tasks
• Modify Tasks
• Delete Tasks
• Reassign Tasks
• Close Tasks
• Create KPI Targets
• Modify KPI Targets

---------------------------------------------------------
Rule 4
---------------------------------------------------------

Performance evaluation is KPI-based.

Attendance is NOT used for performance
calculation.

Performance is measured using:

• KPI Targets
• KPI Achievements
• KPI Weightage

---------------------------------------------------------
Rule 5
---------------------------------------------------------

Every task must contain:

• Owner
• Department
• Target
• Due Date
• Priority
• Status

---------------------------------------------------------
Rule 6
---------------------------------------------------------

Every KPI must contain:

• KPI Name
• KPI Owner
• Department
• Target
• Achievement
• Weightage
• Score

---------------------------------------------------------
Rule 7
---------------------------------------------------------

Every stock movement must be traceable.

The system must maintain a complete stock ledger
for all inventory movements.

---------------------------------------------------------
Rule 8
---------------------------------------------------------

Every critical action must be logged.

Examples:

• User Created
• User Modified
• Task Assigned
• KPI Updated
• Payment Approved
• Stock Updated


=========================================================
6. ORGANIZATIONAL STRUCTURE
=========================================================

The platform supports the following departments:

• Super Admin

• Human Resources (HR)

• Business Development (BD)

• Compliance

• Accounts

• Operations & Supply Chain Management (OSCM)

• Refurbishment

• Projects


=========================================================
7. USER HIERARCHY
=========================================================

Super Admin
│
├── HR Department Users
│
├── Business Development Users
│
├── Compliance Users
│
├── Accounts Users
│
├── OSCM Users
│
├── Refurbishment Users
│
└── Projects Department Users

Notes:

• Multiple users may exist under each department.

• Every user belongs to a department.

• The Super Admin can access all departments.

• Department users only access their permitted
  modules and information.


=========================================================
8. ROLE DEFINITIONS
=========================================================

---------------------------------------------------------
SUPER ADMIN
---------------------------------------------------------

Purpose:

Acts as the command center of the organization.

Responsibilities:

• User Management
• Task Management
• KPI Management
• Department Monitoring
• Performance Monitoring
• Approval Management
• Strategic Oversight

Access:

Full System Access

---------------------------------------------------------
HR
---------------------------------------------------------

Purpose:

People Performance and Records Management

Responsibilities:

• User Records
• Performance Monitoring
• KPI Monitoring
• Performance Reporting

Access:

View All Users
View All Tasks
View All KPIs

Edit User Information Only

---------------------------------------------------------
BUSINESS DEVELOPMENT
---------------------------------------------------------

Purpose:

Lead generation and client acquisition.

Responsibilities:

• Lead Management
• Site Visits
• Material Assessment
• Proposal Creation
• Deal Closure

Access:

CRM Module

---------------------------------------------------------
COMPLIANCE
---------------------------------------------------------

Purpose:

Regulatory and documentation management.

Responsibilities:

• EHS
• EPR
• Client Documentation
• Agreements

Access:

Compliance Module

---------------------------------------------------------
ACCOUNTS
---------------------------------------------------------

Purpose:

Financial verification and payment tracking.

Responsibilities:

• Payment Verification
• Payment Tracking
• Transaction Management

Access:

Accounts Module

---------------------------------------------------------
OSCM
---------------------------------------------------------

Purpose:

Operations and inventory management.

Responsibilities:

• Load Management
• Stock Management
• Storage Management
• Material Tracking

Access:

OSCM Module

---------------------------------------------------------
REFURBISHMENT
---------------------------------------------------------

Purpose:

Device recovery and resale management.

Responsibilities:

• Device Repair
• Device Testing
• Device Sales

Access:

Refurbishment Module

---------------------------------------------------------
PROJECTS
---------------------------------------------------------

Purpose:

Project planning and execution.

Responsibilities:

• Project Tracking
• Timeline Monitoring
• Budget Monitoring

Access:

Projects Module


=========================================================
9. ACCESS CONTROL MATRIX
=========================================================

Action                        SA   HR   BD   COM  ACC  OSCM REF PROJ
--------------------------------------------------------------------
Create User                   Y    N    N    N    N    N    N   N
Edit User                     Y    Y    N    N    N    N    N   N
Delete User                   Y    N    N    N    N    N    N   N

Create Task                   Y    N    N    Y*   N    N    N   N
Edit Task                     Y    N    N    Y*   N    N    N   N
Delete Task                   Y    N    N    N    N    N    N   N

View KPI                      Y    Y    Y    Y    Y    Y    Y   Y

Create KPI Target             Y    N    N    N    N    N    N   N
Modify KPI Target             Y    N    N    N    N    N    N   N

Submit KPI Achievement        N    N    Y    Y    Y    Y    Y   Y

View Reports                  Y    Y    Y    Y    Y    Y    Y   Y

Export Reports                Y    Y    Y    Y    Y    Y    Y   Y

* Compliance may create internal compliance tasks
for their department.


=========================================================
10. KPI FRAMEWORK
=========================================================

Purpose:

Provide measurable performance tracking
for every department.

---------------------------------------------------------
KPI Lifecycle
---------------------------------------------------------

Super Admin
      ↓

Create KPI Target
      ↓

Department User
      ↓

Submit KPI Achievement
      ↓

System
      ↓

Calculate KPI Score
      ↓

HR
      ↓

Review Performance

---------------------------------------------------------
KPI Formula
---------------------------------------------------------

KPI Score

=

(Achievement ÷ Target)

× 100

Example:

Target = 20

Achievement = 18

Score = 90%

---------------------------------------------------------
Weighted KPI Model
---------------------------------------------------------

Task Completion       = 40%

Target Achievement    = 30%

Timeliness            = 20%

Initiative            = 10%

Overall Performance Score

=

Weighted Sum of KPI Scores

---------------------------------------------------------
KPI Components
---------------------------------------------------------

Each KPI contains:

• KPI Name

• KPI Description

• Department

• KPI Owner

• Target

• Achievement

• Weightage

• Review Period

• KPI Score

• Status

=========================================================
END OF PART 1
=========================================================

=========================================================
11. SUPER ADMIN MODULE
=========================================================

Purpose:

The Super Admin (SA) serves as the central command
authority of Green Era Recyclers.

The Super Admin is responsible for monitoring,
controlling, assigning, evaluating, and managing
all organizational activities.

The Super Admin has complete access to every
department and every module.

---------------------------------------------------------
Responsibilities
---------------------------------------------------------

• User Management

• Task Management

• KPI Management

• Department Monitoring

• Approval Management

• Performance Monitoring

• Organization Monitoring

• Strategic Decision Making

---------------------------------------------------------
Core Functions
---------------------------------------------------------

User Management

Task Assignment

Task Monitoring

KPI Target Management

Performance Monitoring

Stock Visibility

Compliance Visibility

Financial Visibility

Project Visibility

Reporting & Analytics

---------------------------------------------------------
Super Admin Dashboard
---------------------------------------------------------

The dashboard acts as the organization's
Command Center.

The objective is to immediately answer:

• What is happening?

• Who is responsible?

• What requires attention?

• Which departments are performing well?

• What stock is available?

• Which tasks are overdue?

---------------------------------------------------------
Dashboard Overview Cards
---------------------------------------------------------

• Total Users

• Active Users

• Open Tasks

• Completed Tasks

• Overdue Tasks

• Active Departments

• Organization Health Score

---------------------------------------------------------
Dashboard Filters
---------------------------------------------------------

Department

User

Role

Day

Week

Month

Quarter

Year

Custom Date Range

---------------------------------------------------------
Organization Health Score
---------------------------------------------------------

A consolidated score calculated using:

• KPI Performance

• Task Completion

• Department Performance

• Critical Alerts

Displayed as:

Organization Health

92 / 100

---------------------------------------------------------
Department Performance Dashboard
---------------------------------------------------------

Departments:

HR

Business Development

Compliance

Accounts

OSCM

Refurbishment

Projects

Displays:

• KPI Score

• Completion Rate

• Open Tasks

• Department Ranking

---------------------------------------------------------
User Performance Dashboard
---------------------------------------------------------

Displays:

• Top Performers

• Lowest Performers

• KPI Ranking

• Task Completion Ranking

---------------------------------------------------------
Task Funnel Dashboard
---------------------------------------------------------

Created
↓
Assigned
↓
In Progress
↓
Submitted
↓
Verified
↓
Completed

Purpose:

Identify task bottlenecks.

---------------------------------------------------------
Workload Distribution
---------------------------------------------------------

Displays:

User Name

Assigned Tasks

Completed Tasks

Pending Tasks

Purpose:

Identify overloaded users.

---------------------------------------------------------
Critical Alert Center
---------------------------------------------------------

Displays:

• Overdue Tasks

• KPI Misses

• Expiring Agreements

• Compliance Risks

• Payment Delays

• Stock Issues

---------------------------------------------------------
AI Insights Panel
---------------------------------------------------------

Displays automated observations.

Examples:

Operations performance increased by 12%.

Compliance achieved all monthly targets.

Copper stock reduced by 18%.

Accounts has pending approvals.

---------------------------------------------------------
User Management
---------------------------------------------------------

Purpose:

Manage all users across the organization.

Only SA can create and remove users.

---------------------------------------------------------
User Information
---------------------------------------------------------

Basic Information

• Name

• Employee ID

• Email

• Phone Number

• Profile Picture

Organization Information

• Department

• Designation

• Role

Status Information

• Active

• Inactive

• Suspended

---------------------------------------------------------
User Actions
---------------------------------------------------------

Create User

Edit User

Activate User

Deactivate User

Delete User

Assign Department

Assign Role

---------------------------------------------------------
Task Management
---------------------------------------------------------

Purpose:

Primary communication and accountability
mechanism of the platform.

---------------------------------------------------------
Task Information
---------------------------------------------------------

Task Title

Description

Department

Assigned User

Assigned By

Priority

Target

Start Date

Due Date

Attachments

---------------------------------------------------------
Task Status Flow
---------------------------------------------------------

Created
↓
Assigned
↓
In Progress
↓
Submitted
↓
Verified
↓
Completed
↓
Closed

---------------------------------------------------------
SA Task Actions
---------------------------------------------------------

Create Task

Edit Task

Delete Task

Reassign Task

Extend Deadline

Close Task

---------------------------------------------------------
Department User Actions
---------------------------------------------------------

Update Progress

Upload Evidence

Submit Completion

Request Extension

Cannot:

Delete Task

Modify Target

Reassign Task

---------------------------------------------------------
KPI Management
---------------------------------------------------------

Only Super Admin can:

• Create KPI Targets

• Modify KPI Targets

• Assign KPI Ownership

• Review KPI Performance

---------------------------------------------------------
Audit Visibility
---------------------------------------------------------

SA can view:

• User Activities

• Task Activities

• KPI Activities

• Financial Activities

• Stock Activities

• Compliance Activities

---------------------------------------------------------
Reports Available
---------------------------------------------------------

Organization Performance

Department Performance

User Performance

KPI Reports

Task Reports

Stock Reports

Compliance Reports

Financial Reports


=========================================================
12. HR MODULE
=========================================================

Purpose:

HR functions as the People Performance
and Records Management Department.

HR is responsible for monitoring people,
maintaining user information, and tracking
performance.

HR does NOT control tasks.

HR evaluates performance.

---------------------------------------------------------
HR Responsibilities
---------------------------------------------------------

User Records

Performance Monitoring

KPI Monitoring

Performance Reporting

Skills Tracking

Certification Tracking

---------------------------------------------------------
HR Access Rights
---------------------------------------------------------

Can View:

• All Users

• All Departments

• All Tasks

• Task Progress

• KPI Records

• Performance Reports

• Historical Performance

Can Edit:

• User Information

• Contact Information

• Department Assignment

• Designation

• Skills

• Certifications

• User Status

Cannot Edit:

• Tasks

• Task Targets

• Task Deadlines

• KPI Targets

• System Settings

---------------------------------------------------------
User Profile Management
---------------------------------------------------------

Store:

Basic Information

Employment Information

Skills

Certifications

Performance History

KPI History

---------------------------------------------------------
Skills Management
---------------------------------------------------------

Store:

Skill Name

Skill Category

Experience Level

Certification Status

Last Updated

---------------------------------------------------------
Certification Management
---------------------------------------------------------

Store:

Certification Name

Issued By

Issue Date

Expiry Date

Status

---------------------------------------------------------
Performance Monitoring
---------------------------------------------------------

Monitor:

User KPI Scores

Department KPI Scores

Achievement Trends

Performance Trends

---------------------------------------------------------
KPI Review Center
---------------------------------------------------------

Purpose:

Centralized KPI monitoring interface.

Displays:

Assigned Target

Achievement

Calculated Score

Status

Department

User

---------------------------------------------------------
KPI Status
---------------------------------------------------------

Achieved

In Progress

Below Target

Missed

---------------------------------------------------------
Performance Categories
---------------------------------------------------------

Excellent

90% and Above

Good

75% - 89%

Average

60% - 74%

Needs Attention

Below 60%

---------------------------------------------------------
HR Dashboard
---------------------------------------------------------

Overview Cards

• Total Users

• Active Users

• High Performers

• Low Performers

• Pending KPI Updates

• Department Average Score

---------------------------------------------------------
Department Comparison Dashboard
---------------------------------------------------------

Compare:

HR

BD

Compliance

Accounts

OSCM

Refurbishment

Projects

Metrics:

• KPI Score

• Target Achievement

• User Performance

---------------------------------------------------------
Performance Reports
---------------------------------------------------------

Top Performers

Lowest Performers

Department Ranking

KPI Trends

Achievement Trends

Historical Performance

---------------------------------------------------------
HR Mission
---------------------------------------------------------

The HR Module should answer:

Who are our best performers?

Who needs support?

How effectively is every department
achieving its targets?

=========================================================
END OF PART 2
=========================================================

=========================================================
13. BUSINESS DEVELOPMENT MODULE (CRM)
=========================================================

Purpose:

The Business Development (BD) Department acts as
the customer acquisition and lead conversion engine
of Green Era Recyclers.

The BD team is responsible for identifying
e-waste opportunities, evaluating potential
clients, converting opportunities into deals,
and ensuring successful material acquisition.

The BD module functions as the CRM system
of the organization.

---------------------------------------------------------
BD Responsibilities
---------------------------------------------------------

• Lead Generation

• Client Acquisition

• Site Visits

• Material Assessment

• Proposal Preparation

• Deal Closure

• Payment Request Initiation

• Collection Coordination

---------------------------------------------------------
CRM PIPELINE
---------------------------------------------------------

Source Lead
↓
Direct Site Visit
↓
Material Qualification
↓
Proposal of Value
↓
Deal Closure
↓
Money Transfer Request
↓
Transport of Materials

This workflow represents the complete
business acquisition lifecycle.

=========================================================
STAGE 1 - SOURCE LEAD
=========================================================

Purpose:

Identify organizations that generate
e-waste and may become future clients.

---------------------------------------------------------
Lead Sources
---------------------------------------------------------

• Industries

• Schools

• Colleges

• Hospitals

• IT Companies

• Government Offices

• Banks

• Hotels

• Residential Communities

• NGOs

---------------------------------------------------------
Lead Information
---------------------------------------------------------

Organization Name

Contact Person

Contact Number

Email

Address

Lead Source

Estimated Material Quantity

Lead Owner

Assigned BD User

Lead Priority

Lead Status

Lead Creation Date

---------------------------------------------------------
Lead Priority
---------------------------------------------------------

Low

Medium

High

Critical

---------------------------------------------------------
Lead Status
---------------------------------------------------------

New

Contacted

Qualified

Rejected

Converted


=========================================================
STAGE 2 - DIRECT SITE VISIT
=========================================================

Purpose:

Physically verify the opportunity
and assess available materials.

---------------------------------------------------------
Site Visit Information
---------------------------------------------------------

Visit Date

Assigned Executive

Location

Material Availability

Estimated Weight

Photos

Supporting Documents

Remarks

---------------------------------------------------------
Site Visit Outcome
---------------------------------------------------------

Qualified

Revisit Required

Rejected

---------------------------------------------------------
Site Visit Dashboard Metrics
---------------------------------------------------------

Total Site Visits

Qualified Visits

Rejected Visits

Pending Visits


=========================================================
STAGE 3 - MATERIAL QUALIFICATION
=========================================================

Purpose:

Evaluate the type, condition,
and value of available e-waste.

---------------------------------------------------------
Material Categories
---------------------------------------------------------

Desktop

Laptop

Server

Networking Equipment

Printers

Medical Equipment

Industrial Electronics

Mixed E-Waste

Other Electronics

---------------------------------------------------------
Material Assessment Information
---------------------------------------------------------

Material Type

Estimated Quantity

Estimated Weight

Condition

Reusability

Hazard Level

Recovery Potential

Remarks

---------------------------------------------------------
Material Qualification Result
---------------------------------------------------------

Qualified

Partially Qualified

Rejected


=========================================================
STAGE 4 - PROPOSAL OF VALUE
=========================================================

Purpose:

Provide valuation and quotation
to the client.

---------------------------------------------------------
Proposal Information
---------------------------------------------------------

Proposal Number

Proposal Date

Client Name

Material Value

Collection Cost

Transportation Cost

Net Offer

Proposal Validity

Prepared By

---------------------------------------------------------
Proposal Status
---------------------------------------------------------

Draft

Sent

Under Review

Accepted

Rejected

Expired

---------------------------------------------------------
Proposal Dashboard Metrics
---------------------------------------------------------

Total Proposals

Accepted Proposals

Rejected Proposals

Proposal Value

Conversion Percentage


=========================================================
STAGE 5 - DEAL CLOSURE
=========================================================

Purpose:

Finalize the agreement between
Green Era and the client.

---------------------------------------------------------
Deal Information
---------------------------------------------------------

Deal Number

Client Name

Agreement Date

Final Value

Pickup Date

Contract Copy

Terms & Conditions

Closed By

---------------------------------------------------------
Deal Status
---------------------------------------------------------

Won

Lost

On Hold

---------------------------------------------------------
Deal Dashboard Metrics
---------------------------------------------------------

Deals Won

Deals Lost

Revenue Generated

Deal Conversion Rate


=========================================================
STAGE 6 - MONEY TRANSFER REQUEST
=========================================================

Purpose:

Initiate financial processing
for approved deals.

---------------------------------------------------------
Workflow
---------------------------------------------------------

BD
↓
Accounts Verification
↓
Super Admin Approval
↓
Payment Release

---------------------------------------------------------
Payment Request Information
---------------------------------------------------------

Request Number

Deal Number

Client Name

Amount

Bank Details

Payment Purpose

Supporting Documents

Request Date

Requested By

---------------------------------------------------------
Payment Status
---------------------------------------------------------

Pending

Under Verification

Approved

Rejected

Paid


=========================================================
STAGE 7 - TRANSPORT OF MATERIALS
=========================================================

Purpose:

Coordinate material collection
and transportation.

---------------------------------------------------------
Transport Information
---------------------------------------------------------

Pickup Date

Pickup Address

Vehicle Number

Driver Name

Expected Weight

Material Type

Transport Coordinator

---------------------------------------------------------
Transport Status
---------------------------------------------------------

Scheduled

Assigned

Picked Up

In Transit

Delivered

Completed

---------------------------------------------------------
Transport Dashboard Metrics
---------------------------------------------------------

Scheduled Pickups

Completed Pickups

Pending Pickups

Collected Weight


=========================================================
BD DASHBOARD
=========================================================

Purpose:

Provide complete visibility into
the sales and acquisition pipeline.

---------------------------------------------------------
Overview Cards
---------------------------------------------------------

Total Leads

Active Leads

Site Visits

Qualified Opportunities

Proposals Sent

Deals Closed

Material Quantity

Revenue Generated

---------------------------------------------------------
Dashboard Filters
---------------------------------------------------------

Lead Source

Assigned User

Material Type

Date Range

Month

Quarter

Year

---------------------------------------------------------
Analytics Section
---------------------------------------------------------

Lead Conversion Funnel

Lead Source Performance

Proposal Performance

Deal Performance

Revenue Analysis

Material Acquisition Analysis

---------------------------------------------------------
Lead Conversion Funnel
---------------------------------------------------------

Leads
↓
Site Visits
↓
Material Qualification
↓
Proposal
↓
Deal Closure
↓
Money Transfer
↓
Transport

Purpose:

Identify conversion bottlenecks.

---------------------------------------------------------
Lead Source Analysis
---------------------------------------------------------

Compare performance of:

Industries

Schools

Colleges

Hospitals

IT Companies

Government Offices

Banks

Hotels

Residential Communities

NGOs

Metrics:

Lead Count

Conversion %

Revenue Generated

Material Quantity

---------------------------------------------------------
Revenue Dashboard
---------------------------------------------------------

Proposal Value

Closed Deal Value

Collection Value

Monthly Revenue

Quarterly Revenue

Yearly Revenue

---------------------------------------------------------
Material Acquisition Dashboard
---------------------------------------------------------

Material Type

Quantity

Weight

Source

Collection Value


=========================================================
BD KPI FRAMEWORK
=========================================================

Lead Generation

Target: 50 Leads

Achievement: 42 Leads

---------------------------------------------------------

Site Visits

Target: 25 Visits

Achievement: 23 Visits

---------------------------------------------------------

Qualified Opportunities

Target: 20

Achievement: 18

---------------------------------------------------------

Proposal Value

Target: ₹25 Lakhs

Achievement: ₹22 Lakhs

---------------------------------------------------------

Deal Closure

Target: 15 Deals

Achievement: 13 Deals

---------------------------------------------------------

Revenue Generation

Target: Department Defined

Achievement: Actual Revenue


=========================================================
BD REPORTS
=========================================================

Lead Reports

Site Visit Reports

Material Qualification Reports

Proposal Reports

Deal Reports

Revenue Reports

Collection Reports

User Performance Reports

KPI Reports


=========================================================
BD MISSION
=========================================================

The Business Development Module
should answer:

• Where are opportunities coming from?

• How efficiently are they converted
  into business?

• What value are they generating?

• How much material is being acquired?

• Which BD users are performing best?

=========================================================
END OF BUSINESS DEVELOPMENT MODULE
=========================================================


=========================================================
14. COMPLIANCE MODULE
=========================================================

Purpose:

The Compliance Department ensures that
all regulatory requirements, EPR obligations,
client documentation, agreements,
and internal compliance activities are
properly managed and maintained.

Compliance acts as the organization's
regulatory control center.

---------------------------------------------------------
Compliance Responsibilities
---------------------------------------------------------

• EHS Management

• EPR Management

• Client Documentation

• Agreement Management

• Compliance Monitoring

• Compliance Reporting

• Regulatory Tracking

---------------------------------------------------------
Compliance Structure
---------------------------------------------------------

Compliance
│
├── EHS
│   ├── Machine Health
│   ├── PC Client
│   └── PQ
│
├── EPR
│   └── Producer Documents
│
└── Client Documentation
    ├── Forms
    ├── IR
    ├── COD
    └── Agreements

---------------------------------------------------------
Important Note
---------------------------------------------------------

The business definitions of:

PC Client

PQ

IR

COD

must be finalized according to
Green Era's internal workflow
before development begins.

=========================================================
SECTION 1 - EHS
(Environment, Health & Safety)
=========================================================

Purpose:

Monitor operational safety,
equipment condition,
and environmental compliance.

---------------------------------------------------------
Machine Health
---------------------------------------------------------

Machine Name

Machine ID

Inspection Date

Status

Remarks

Next Inspection Date

---------------------------------------------------------
Machine Status
---------------------------------------------------------

Healthy

Maintenance Required

Critical

---------------------------------------------------------
PC Client
---------------------------------------------------------

Track:

Pollution Control Documentation

Certificates

Renewals

Authorizations

---------------------------------------------------------
PQ
---------------------------------------------------------

Track:

Quality Reviews

Observations

Corrective Actions

Internal Assessments

=========================================================
SECTION 2 - EPR
(Extended Producer Responsibility)
=========================================================

Purpose:

Manage producer obligations
and EPR-related documentation.

---------------------------------------------------------
Producer Information
---------------------------------------------------------

Producer Name

Registration Number

Contact Person

State

Category

Validity Period

---------------------------------------------------------
EPR Documentation
---------------------------------------------------------

Registration Documents

Certificates

Authorizations

Supporting Files

Contracts

---------------------------------------------------------
EPR Monitoring
---------------------------------------------------------

Assigned Quantity

Processed Quantity

Pending Quantity

Completion %

=========================================================
SECTION 3 - CLIENT DOCUMENTATION
=========================================================

Purpose:

Maintain customer-related
documentation and agreements.

---------------------------------------------------------
Forms
---------------------------------------------------------

Collection Forms

Internal Forms

Submission Forms

Client Forms

---------------------------------------------------------
IR
---------------------------------------------------------

Report Number

Client

Date

Prepared By

Attachments

Status

---------------------------------------------------------
COD
---------------------------------------------------------

Document Number

Client

Issue Date

Expiry Date

Status

---------------------------------------------------------
COD Status
---------------------------------------------------------

Active

Expired

Renewal Due

---------------------------------------------------------
Agreements
---------------------------------------------------------

Agreement Number

Client Name

Agreement Type

Start Date

End Date

Status

Attachments

---------------------------------------------------------
Agreement Status
---------------------------------------------------------

Draft

Active

Expired

Renewal Due

=========================================================
END OF PART 3
=========================================================

=========================================================
15. COMPLIANCE DASHBOARD
=========================================================

Purpose:

Provide complete visibility into
compliance activities, regulatory obligations,
document status, EPR progress,
and agreement management.

---------------------------------------------------------
Overview Cards
---------------------------------------------------------

Total Compliance Tasks

Pending Compliance Tasks

Completed Compliance Tasks

Active Producers

Active Agreements

Documents Expiring Soon

Critical Compliance Issues

EPR Completion %

---------------------------------------------------------
Dashboard Filters
---------------------------------------------------------

Compliance Type

User

Client

Month

Quarter

Year

Status

---------------------------------------------------------
Analytics Section
---------------------------------------------------------

Task Status Analysis

Document Expiry Tracker

Agreement Tracker

EPR Progress Tracker

Compliance Performance Analysis

---------------------------------------------------------
Task Status Dashboard
---------------------------------------------------------

Pending

In Progress

Completed

Overdue

---------------------------------------------------------
Document Expiry Tracker
---------------------------------------------------------

Expiring Within:

30 Days

60 Days

90 Days

---------------------------------------------------------
Agreement Dashboard
---------------------------------------------------------

Active Agreements

Expired Agreements

Renewal Due Agreements

Upcoming Expirations

---------------------------------------------------------
EPR Dashboard
---------------------------------------------------------

Assigned Quantity

Processed Quantity

Pending Quantity

Completion Percentage

=========================================================
COMPLIANCE KPI FRAMEWORK
=========================================================

Documentation Completion

Target: 50 Documents

Achievement: 48 Documents

---------------------------------------------------------

Agreement Renewals

Target: 10 Renewals

Achievement: 9 Renewals

---------------------------------------------------------

EPR Completion

Target: 100 Tons

Achievement: 92 Tons

---------------------------------------------------------

Compliance Tasks

Target: 25 Tasks

Achievement: 23 Tasks

=========================================================
COMPLIANCE REPORTS
=========================================================

Compliance Reports

Agreement Reports

Document Reports

EPR Reports

Expiry Reports

Client Documentation Reports

User Performance Reports

KPI Reports

=========================================================
COMPLIANCE MISSION
=========================================================

The Compliance Module should answer:

• Are we compliant?

• Are our obligations fulfilled?

• Which documents are expiring?

• Which agreements require renewal?

• Are EPR targets being achieved?

• Which compliance activities need attention?


=========================================================
16. OSCM MODULE
=========================================================

(Operations & Supply Chain Management)

Purpose:

OSCM is responsible for managing
incoming materials, material processing,
stock generation, storage management,
inventory monitoring,
and operational visibility.

This module acts as the operational backbone
of Green Era Recyclers.

=========================================================
OSCM RESPONSIBILITIES
=========================================================

• Incoming Load Management

• Material Segregation

• Material Recovery Tracking

• Stock Management

• Storage Management

• Inventory Monitoring

• Daily Reporting

• Material Traceability

=========================================================
OSCM STRUCTURE
=========================================================

OSCM
│
├── Incoming Loads
│
├── Material Segregation
│
├── Production / Extraction
│
├── Storage Management
│
└── Stock Monitoring

=========================================================
SECTION 1 - INCOMING LOADS
=========================================================

Purpose:

Track all incoming material loads.

---------------------------------------------------------
Load Information
---------------------------------------------------------

Load Number

Date

Source

Supplier / Client

Vehicle Number

Gross Weight

Net Weight

Material Type

Remarks

---------------------------------------------------------
Load Status
---------------------------------------------------------

Received

Processing

Completed

=========================================================
SECTION 2 - MATERIAL SEGREGATION
=========================================================

Purpose:

Categorize incoming materials.

Example:

Load #145

Desktop Scrap     250 KG

Laptop Scrap      150 KG

PCB               200 KG

Plastic           180 KG

Cables            120 KG

Others            100 KG

---------------------------------------------------------
Segregation Fields
---------------------------------------------------------

Load Number

Material Category

Weight

Date

Remarks

=========================================================
SECTION 3 - PRODUCTION / EXTRACTION
=========================================================

Purpose:

Track recovered materials extracted
from incoming loads.

Example:

Input

PCB Scrap
500 KG

Output

Copper
120 KG

Plastic
150 KG

---------------------------------------------------------
Production Record
---------------------------------------------------------

Batch Number

Input Material

Input Weight

Output Material

Output Weight

Recovery Percentage

Date

Remarks

=========================================================
SECTION 4 - STORAGE MANAGEMENT
=========================================================

Purpose:

Track where materials are physically stored.

---------------------------------------------------------
Storage Locations
---------------------------------------------------------

Warehouse A

Warehouse B

Metal Yard

Plastic Yard

Hazardous Storage

---------------------------------------------------------
Storage Record
---------------------------------------------------------

Location

Material

Quantity

Date Added

Last Updated

Status

=========================================================
SECTION 5 - STOCK MONITORING
=========================================================

Purpose:

Provide complete inventory visibility.

=========================================================
ACTUAL GREEN ERA STOCK CATEGORIES
=========================================================

Silver Tip Scrap

Granulated Copper

Aluminium

Brass

Copper

Rotor & Small Motor

Plastic

Add-On Cards

Processor

RAM

PCB

Radiator

Hard Disk

Keyboard Sheet

=========================================================
STOCK LEDGER SYSTEM
=========================================================

Every stock movement must be recorded.

---------------------------------------------------------
Ledger Fields
---------------------------------------------------------

Date

Material

Movement Type

Quantity

Reference Number

Remarks

---------------------------------------------------------
Movement Types
---------------------------------------------------------

INWARD

• Load Recovery

• Purchase

• Transfer

• Adjustment

OUTWARD

• Sale

• Transfer

• Disposal

• Adjustment

=========================================================
STOCK FORMULA
=========================================================

Closing Stock

=

Opening Stock

+

Inward

-

Outward

The system must automatically calculate
all stock balances.

=========================================================
SUPER ADMIN STOCK VISIBILITY
=========================================================

The Super Admin must have complete
visibility of inventory.

---------------------------------------------------------
View 1 - Current Stock
---------------------------------------------------------

Material

Current Quantity

---------------------------------------------------------
View 2 - Daily Stock Movement
---------------------------------------------------------

Opening Stock

Added

Removed

Closing Stock

---------------------------------------------------------
View 3 - Load-Based Tracking
---------------------------------------------------------

Load Number

Input Weight

Output Weight

Recovery %

---------------------------------------------------------
View 4 - Material Recovery Analysis
---------------------------------------------------------

Copper

Aluminium

Plastic

PCB

RAM

Processors

Etc.

---------------------------------------------------------
View 5 - Storage Utilization
---------------------------------------------------------

Warehouse Utilization

Material Distribution

Storage Capacity

=========================================================
OSCM DASHBOARD
=========================================================

Overview Cards

Loads Received Today

Total Weight Received

Materials Extracted

Current Stock Value

Storage Utilization

Pending Loads

---------------------------------------------------------
Dashboard Filters
---------------------------------------------------------

Material Type

Storage Location

Load Number

Date Range

Month

Quarter

Year

---------------------------------------------------------
Analytics Section
---------------------------------------------------------

Incoming vs Output

Material Recovery

Stock Trend Analysis

Storage Utilization

Inventory Movement

=========================================================
OSCM KPI FRAMEWORK
=========================================================

Load Processing

Target: 50 Loads

Achievement: 47 Loads

---------------------------------------------------------

Material Extraction

Target: 20 Tons

Achievement: 18 Tons

---------------------------------------------------------

Stock Accuracy

Target: 100%

Achievement: 98%

---------------------------------------------------------

Daily Reporting

Target: 30 Reports

Achievement: 29 Reports

=========================================================
OSCM REPORTS
=========================================================

Load Reports

Inventory Reports

Stock Reports

Material Recovery Reports

Storage Reports

Movement Reports

User Performance Reports

KPI Reports

=========================================================
OSCM MISSION
=========================================================

The OSCM Module should answer:

• What came in today?

• What was processed?

• What was recovered?

• What is currently in stock?

• Where is it stored?

• How much inventory is available?

• Which materials are moving fastest?

=========================================================
END OF PART 4
=========================================================

=========================================================
17. ACCOUNTS MODULE
=========================================================

Purpose:

The Accounts Department is responsible for
financial verification, payment processing,
transaction monitoring, and financial accountability.

Accounts acts as the financial control point
between Business Development, Operations,
Compliance, and Management.

=========================================================
ACCOUNTS RESPONSIBILITIES
=========================================================

• Verify Payment Requests

• Validate Financial Documents

• Process Payments

• Track Transactions

• Monitor Outstanding Payments

• Maintain Financial Records

• Generate Financial Reports

• Support Financial Audits

=========================================================
ACCOUNTS WORKFLOW
=========================================================

BD
↓
Money Transfer Request
↓
Accounts Verification
↓
SA Approval
↓
Payment Release
↓
OSCM Pickup

=========================================================
PAYMENT REQUEST MANAGEMENT
=========================================================

---------------------------------------------------------
Payment Request Information
---------------------------------------------------------

Request Number

Deal Number

Client Name

Amount

Payment Purpose

Bank Details

Supporting Documents

Request Date

Requested By

Department

---------------------------------------------------------
Verification Status
---------------------------------------------------------

Pending

Under Verification

Approved

Rejected

Paid

=========================================================
TRANSACTION REGISTER
=========================================================

Purpose:

Maintain a complete record of
all financial transactions.

---------------------------------------------------------
Transaction Information
---------------------------------------------------------

Transaction ID

Transaction Date

Transaction Type

Amount

Client / Vendor

Department

Reference Number

Status

Remarks

=========================================================
ACCOUNTS DASHBOARD
=========================================================

Overview Cards

Pending Payments

Approved Payments

Rejected Payments

Outstanding Payments

Monthly Payment Value

Transactions Processed

---------------------------------------------------------
Dashboard Filters
---------------------------------------------------------

Department

Transaction Type

Client

Month

Quarter

Year

Status

---------------------------------------------------------
Analytics
---------------------------------------------------------

Payment Status Analysis

Monthly Payment Trends

Outstanding Amount Analysis

Department-wise Requests

Financial Summary

=========================================================
ACCOUNTS KPI FRAMEWORK
=========================================================

Payment Processing

Target: 100 Requests

Achievement: 96 Requests

---------------------------------------------------------

Approval Turnaround Time

Target: 2 Days

Achievement: 1.8 Days

---------------------------------------------------------

Transaction Accuracy

Target: 100%

Achievement: 99.5%

=========================================================
ACCOUNTS REPORTS
=========================================================

Payment Reports

Transaction Reports

Outstanding Payment Reports

Department Financial Reports

Monthly Financial Summary

KPI Reports

=========================================================
ACCOUNTS MISSION
=========================================================

The Accounts Module should answer:

• Which payments are pending?

• Which payments are approved?

• Which payments have been released?

• What financial obligations remain?

• Which departments are generating requests?

=========================================================
18. REFURBISHMENT MODULE
=========================================================

Purpose:

Manage reusable electronic devices
from receipt to resale.

The objective is to maximize value recovery
before recycling.

=========================================================
REFURBISHMENT RESPONSIBILITIES
=========================================================

• Device Inspection

• Device Repair

• Device Testing

• Quality Check

• Device Sales

• Revenue Tracking

=========================================================
REFURBISHMENT WORKFLOW
=========================================================

Device Received
↓
Inspection
↓
Repair
↓
Testing
↓
Quality Check
↓
Ready For Sale
↓
Sold

=========================================================
DEVICE CATEGORIES
=========================================================

Laptop

Desktop

Monitor

Server

Mobile Phone

Networking Equipment

Other Electronics

=========================================================
DEVICE INFORMATION
=========================================================

Device ID

Device Type

Brand

Model

Serial Number

Condition

Source

Assigned Technician

Status

=========================================================
REPAIR INFORMATION
=========================================================

Repair Date

Issue Description

Parts Replaced

Repair Cost

Repair Notes

=========================================================
TESTING INFORMATION
=========================================================

Testing Date

Testing Result

QC Status

Approved By

=========================================================
REFURBISHMENT DASHBOARD
=========================================================

Overview Cards

Devices Received

Devices Under Repair

Devices Under Testing

Ready For Sale

Devices Sold

Revenue Generated

---------------------------------------------------------
Dashboard Filters
---------------------------------------------------------

Device Type

Brand

Status

Date Range

Month

Quarter

Year

=========================================================
REFURBISHMENT KPI FRAMEWORK
=========================================================

Repair Completion

Target: 100 Devices

Achievement: 92 Devices

---------------------------------------------------------

Sales Conversion

Target: 80 Devices

Achievement: 74 Devices

---------------------------------------------------------

Revenue Generation

Target: ₹5,00,000

Achievement: ₹4,60,000

=========================================================
REFURBISHMENT REPORTS
=========================================================

Device Reports

Repair Reports

Testing Reports

Sales Reports

Revenue Reports

KPI Reports

=========================================================
REFURBISHMENT MISSION
=========================================================

The Refurbishment Module should answer:

• How many devices are recoverable?

• How many devices are repaired?

• How many devices are sold?

• How much revenue is generated?

=========================================================
19. PROJECTS MODULE
=========================================================

Purpose:

Manage organization-wide projects,
campaigns, awareness programs,
and strategic initiatives.

=========================================================
PROJECT TYPES
=========================================================

Corporate Collection Drives

Government Projects

School Awareness Programs

CSR Programs

Collection Campaigns

Internal Strategic Projects

=========================================================
PROJECT INFORMATION
=========================================================

Project Name

Project Code

Project Owner

Department

Start Date

End Date

Budget

Status

Description

=========================================================
PROJECT WORKFLOW
=========================================================

Created
↓
Assigned
↓
In Progress
↓
Review
↓
Completed
↓
Closed

=========================================================
PROJECT TASK MANAGEMENT
=========================================================

Each project may contain:

Project Tasks

Milestones

Deliverables

Assigned Users

Deadlines

Attachments

=========================================================
PROJECT DASHBOARD
=========================================================

Overview Cards

Active Projects

Completed Projects

Delayed Projects

Budget Utilization

Project Completion %

---------------------------------------------------------
Dashboard Filters
---------------------------------------------------------

Project

Department

Owner

Status

Month

Quarter

Year

=========================================================
PROJECT KPI FRAMEWORK
=========================================================

Project Completion

Target: 10 Projects

Achievement: 9 Projects

---------------------------------------------------------

Timeline Adherence

Target: 100%

Achievement: 92%

---------------------------------------------------------

Budget Utilization

Target: 100%

Achievement: 96%

=========================================================
PROJECT REPORTS
=========================================================

Project Reports

Milestone Reports

Budget Reports

Department Reports

Completion Reports

KPI Reports

=========================================================
PROJECT MISSION
=========================================================

The Projects Module should answer:

• What projects are active?

• What is their progress?

• Are projects on schedule?

• Are projects within budget?

=========================================================
20. INTER-DEPARTMENT WORKFLOW
=========================================================

Purpose:

Define how departments interact
throughout the business lifecycle.

=========================================================
PRIMARY BUSINESS WORKFLOW
=========================================================

Lead Generation (BD)
↓
Site Visit (BD)
↓
Material Qualification (BD)
↓
Proposal Submission (BD)
↓
Deal Closure (BD)
↓
Money Transfer Request (BD)
↓
Accounts Verification
↓
SA Approval
↓
Transport Request
↓
OSCM Pickup
↓
Material Processing
↓
Stock Entry
↓
Compliance Documentation
↓
Completed

=========================================================
TASK WORKFLOW
=========================================================

SA Creates Task
↓
Department User
↓
Progress Updates
↓
Submission
↓
Verification
↓
Completion

=========================================================
KPI WORKFLOW
=========================================================

SA Creates KPI
↓
Department User
↓
Achievement Submission
↓
System Calculation
↓
HR Review

=========================================================
END OF PART 5
=========================================================

=========================================================
21. NOTIFICATION SYSTEM
=========================================================

Purpose:

Provide real-time alerts, reminders,
and activity updates across all modules.

The Notification System ensures that
important activities are never missed.

=========================================================
NOTIFICATION CATEGORIES
=========================================================

Task Notifications

KPI Notifications

Compliance Notifications

Accounts Notifications

OSCM Notifications

Project Notifications

System Notifications

=========================================================
TASK NOTIFICATIONS
=========================================================

Task Assigned

Task Updated

Task Deadline Approaching

Task Overdue

Task Submitted

Task Verified

Task Completed

=========================================================
KPI NOTIFICATIONS
=========================================================

KPI Assigned

KPI Updated

KPI Achievement Submitted

KPI Target Missed

KPI Review Pending

=========================================================
COMPLIANCE NOTIFICATIONS
=========================================================

Agreement Expiring

Document Expiring

EPR Deadline Approaching

Compliance Task Due

Compliance Task Overdue

=========================================================
ACCOUNTS NOTIFICATIONS
=========================================================

Payment Request Created

Payment Request Approved

Payment Request Rejected

Payment Released

Outstanding Payment Alert

=========================================================
OSCM NOTIFICATIONS
=========================================================

Load Received

Material Added

Stock Threshold Reached

Storage Capacity Warning

Inventory Adjustment

=========================================================
PROJECT NOTIFICATIONS
=========================================================

Project Created

Milestone Achieved

Project Delayed

Budget Threshold Reached

Project Completed

=========================================================
SYSTEM NOTIFICATIONS
=========================================================

User Created

User Updated

Role Changed

Password Reset

System Announcements

=========================================================
22. AUDIT LOG SYSTEM
=========================================================

Purpose:

Track every critical action
performed within the system.

Provides:

• Accountability

• Traceability

• Compliance

• Audit Readiness

=========================================================
AUDIT LOG INFORMATION
=========================================================

Timestamp

User

Department

Module

Action

Description

IP Address

Reference ID

=========================================================
AUDIT EXAMPLES
=========================================================

User Created

User Updated

Task Assigned

Task Modified

Task Closed

KPI Created

KPI Updated

Payment Approved

Stock Updated

Agreement Renewed

Project Created

=========================================================
AUDIT DASHBOARD
=========================================================

Recent Activities

User Activity Analysis

Department Activity Analysis

Critical Actions

Export Audit Reports

=========================================================
23. REPORTS MODULE
=========================================================

Purpose:

Provide management-level reports
across all departments.

Reports should support:

PDF Export

Excel Export

Print Format

=========================================================
SUPER ADMIN REPORTS
=========================================================

Organization Performance Report

Department Performance Report

User Performance Report

Task Status Report

KPI Achievement Report

Stock Summary Report

Financial Summary Report

=========================================================
HR REPORTS
=========================================================

Employee Performance Report

Department Ranking Report

KPI Report

Skills Report

Certification Report

=========================================================
BD REPORTS
=========================================================

Lead Report

Site Visit Report

Proposal Report

Deal Report

Revenue Report

Lead Conversion Report

=========================================================
COMPLIANCE REPORTS
=========================================================

Compliance Report

EPR Report

Agreement Report

Document Expiry Report

Client Documentation Report

=========================================================
OSCM REPORTS
=========================================================

Load Report

Inventory Report

Stock Report

Material Recovery Report

Storage Utilization Report

Daily Stock Movement Report

=========================================================
ACCOUNTS REPORTS
=========================================================

Payment Report

Transaction Report

Outstanding Report

Department Financial Report

=========================================================
REFURBISHMENT REPORTS
=========================================================

Device Report

Repair Report

Sales Report

Revenue Report

=========================================================
PROJECT REPORTS
=========================================================

Project Progress Report

Milestone Report

Budget Report

Completion Report

=========================================================
24. SYSTEM NAVIGATION STRUCTURE
=========================================================

Main Navigation

Dashboard

User Management

Task Management

KPI Management

---------------------------------------------------------

Departments

HR

Business Development

Compliance

Accounts

OSCM

Refurbishment

Projects

---------------------------------------------------------

System Modules

Reports

Notifications

Audit Logs

Settings

=========================================================
25. DASHBOARD STANDARDIZATION
=========================================================

Every module dashboard should
follow the same structure.

=========================================================
SECTION 1
=========================================================

Overview Cards

=========================================================
SECTION 2
=========================================================

Filters

=========================================================
SECTION 3
=========================================================

Analytics & Charts

=========================================================
SECTION 4
=========================================================

Data Tables

=========================================================
SECTION 5
=========================================================

Recent Activities

=========================================================
SECTION 6
=========================================================

Reports

=========================================================
SECTION 7
=========================================================

KPI Section

=========================================================
26. DATABASE ARCHITECTURE
=========================================================

Purpose:

Provide a scalable relational
database structure.

=========================================================
CORE TABLES
=========================================================

users

departments

roles

permissions

=========================================================
TASK MANAGEMENT
=========================================================

tasks

task_updates

task_attachments

=========================================================
KPI MANAGEMENT
=========================================================

kpi_targets

kpi_achievements

kpi_scores

=========================================================
HR TABLES
=========================================================

user_profiles

skills

certifications

=========================================================
BD CRM TABLES
=========================================================

leads

site_visits

material_qualifications

proposals

deals

transport_requests

=========================================================
COMPLIANCE TABLES
=========================================================

compliance_tasks

epr_records

agreements

forms

ir_records

cod_records

=========================================================
ACCOUNTS TABLES
=========================================================

payment_requests

transactions

payments

payment_approvals

=========================================================
OSCM TABLES
=========================================================

loads

load_materials

stock_materials

stock_transactions

stock_summary

storage_locations

=========================================================
REFURBISHMENT TABLES
=========================================================

devices

repairs

testing_records

sales

=========================================================
PROJECT TABLES
=========================================================

projects

project_members

project_tasks

project_milestones

=========================================================
SYSTEM TABLES
=========================================================

notifications

audit_logs

activity_logs

=========================================================
27. MASTER KPI LIBRARY
=========================================================

HR KPIs

User Record Accuracy

Performance Reviews

KPI Monitoring

---------------------------------------------------------

BD KPIs

Lead Generation

Site Visits

Qualified Opportunities

Proposal Value

Deal Closure

Revenue Generated

---------------------------------------------------------

Compliance KPIs

Documentation Completion

Agreement Renewals

EPR Completion

Compliance Tasks

---------------------------------------------------------

Accounts KPIs

Payment Processing

Transaction Accuracy

Approval Turnaround Time

---------------------------------------------------------

OSCM KPIs

Load Processing

Material Recovery

Stock Accuracy

Daily Reporting

---------------------------------------------------------

Refurbishment KPIs

Devices Repaired

Devices Sold

Revenue Generated

---------------------------------------------------------

Project KPIs

Project Completion

Timeline Adherence

Budget Utilization

=========================================================
28. DEVELOPMENT ROADMAP
=========================================================

PHASE 1

Authentication

User Management

Roles & Permissions

Task Management

KPI Management

---------------------------------------------------------

PHASE 2

HR Module

Business Development CRM

---------------------------------------------------------

PHASE 3

Compliance Module

Accounts Module

---------------------------------------------------------

PHASE 4

OSCM Module

Inventory System

Stock Ledger

---------------------------------------------------------

PHASE 5

Refurbishment Module

Projects Module

---------------------------------------------------------

PHASE 6

Reports

Notifications

Audit Logs

---------------------------------------------------------

PHASE 7

AI Insights

Advanced Analytics

Forecasting

=========================================================
29. TECHNICAL ARCHITECTURE
=========================================================

Frontend

React

Tailwind CSS

ShadCN UI

---------------------------------------------------------

Backend

Node.js

Express.js

---------------------------------------------------------

Database

MySQL

---------------------------------------------------------

Authentication

JWT

Role-Based Access Control

---------------------------------------------------------

Storage

Local Storage

Future:

Cloud Storage

Cloudinary

---------------------------------------------------------

Reports

PDF Export

Excel Export

=========================================================
30. PROJECT SUCCESS CRITERIA
=========================================================

The project will be considered successful if:

✓ 100% Department Visibility

✓ KPI-Based Performance Tracking

✓ Centralized Task Management

✓ Lead-to-Recycling Workflow Tracking

✓ Real-Time Stock Visibility

✓ Compliance Monitoring

✓ Financial Accountability

✓ Inter-Department Coordination

✓ Management-Level Reporting

✓ Audit Readiness

✓ Scalable System Architecture


=========================================================
31. ADMIN MODULE
=========================================================

Purpose:

The Admin role acts as the operational
management layer between the Super Admin
and department users.

Admins are created and managed only by
the Super Admin.

=========================================================
ADMIN RESPONSIBILITIES
=========================================================

• Monitor Departments

• Assign Tasks

• Review KPI Progress

• Generate Reports

• Monitor Department Performance

• Coordinate Inter-Department Activities

=========================================================
ADMIN ACCESS
=========================================================

Can:

• View All Modules

• View All Users

• View All Reports

• Create Tasks

• Assign Tasks

• Update Tasks

• Monitor KPIs

• Generate Reports

---------------------------------------------------------

Cannot:

• Create Users

• Delete Users

• Delete Tasks

• Delete KPI Targets

• Modify System Settings

• Create Admin Users

=========================================================
ADMIN CREATION RULE
=========================================================

Only Super Admin can:

• Create Admin

• Edit Admin

• Remove Admin

=========================================================
33. KPI APPROVAL WORKFLOW
=========================================================

Purpose:

Ensure KPI achievements are validated
before affecting performance calculations.

=========================================================
WORKFLOW
=========================================================

SA Creates KPI Target
↓
Department User Updates Achievement
↓
Achievement Submitted
↓
Department Verification
↓
HR Review
↓
System Calculates Final Score
↓
Performance Dashboard Updated

=========================================================
KPI STATUS
=========================================================

Assigned

In Progress

Submitted

Under Review

Approved

Rejected

Closed

=========================================================
34. APPROVAL ENGINE
=========================================================

Purpose:

Provide a common approval mechanism
across all modules.

=========================================================
STANDARD APPROVAL FLOW
=========================================================

Draft
↓
Submitted
↓
Under Review
↓
Approved

OR

Rejected

OR

Returned For Correction

=========================================================
MODULES USING APPROVALS
=========================================================

Tasks

Payment Requests

Projects

Compliance Documents

KPI Claims

Stock Adjustments

Agreements

=========================================================
35. MASTER STATUS LIBRARY
=========================================================

Purpose:

Provide consistent status values
across all modules.

=========================================================
GENERAL STATUS
=========================================================

Active

Inactive

Archived

=========================================================
WORKFLOW STATUS
=========================================================

Draft

Submitted

Under Review

Approved

Rejected

Returned

Closed

=========================================================
TASK STATUS
=========================================================

Created

Assigned

In Progress

Submitted

Verified

Completed

Closed

=========================================================
PRIORITY LEVELS
=========================================================

Low

Medium

High

Critical

=========================================================
36. ATTACHMENT MANAGEMENT SYSTEM
=========================================================

Purpose:

Provide a common file management
system across all modules.

=========================================================
ATTACHMENT INFORMATION
=========================================================

File Name

File Type

File Size

Module

Reference ID

Description

Uploaded By

Uploaded Date

=========================================================
SUPPORTED FILE TYPES
=========================================================

PDF

DOCX

XLSX

CSV

JPG

PNG

ZIP

=========================================================
USED IN
=========================================================

Tasks

Compliance

Deals

Payments

Projects

Refurbishment

User Profiles

=========================================================
37. DASHBOARD WIDGET LIBRARY
=========================================================

Purpose:

Provide reusable dashboard components
throughout the platform.

=========================================================
AVAILABLE WIDGETS
=========================================================

KPI Cards

Summary Cards

Bar Charts

Line Charts

Pie Charts

Area Charts

Leaderboard

Activity Feed

Recent Activities

Alerts Panel

Notifications Panel

Task Funnel

Department Ranking

Stock Overview

Financial Overview

=========================================================
38. MATERIAL MASTER MANAGEMENT
=========================================================

Purpose:

Maintain centralized material definitions
for inventory and stock tracking.

=========================================================
MATERIAL MASTER FIELDS
=========================================================

Material Code

Material Name

Category

Unit

Description

Recovery Type

Status

=========================================================
MATERIAL CATEGORIES
=========================================================

METALS

Copper

Granulated Copper

Brass

Aluminium

Silver Tip Scrap

Rotor & Small Motor

---------------------------------------------------------

PLASTICS

Plastic

---------------------------------------------------------

PCB & ELECTRONICS

PCB

Add-On Cards

---------------------------------------------------------

COMPONENTS

RAM

Processor

Hard Disk

Radiator

Keyboard Sheet

=========================================================
39. SLA MANAGEMENT
=========================================================

(Service Level Agreement)

Purpose:

Track completion performance
against expected timelines.

=========================================================
TASK SLA
=========================================================

Assigned Date

Expected Completion Date

Actual Completion Date

SLA Status

=========================================================
PAYMENT SLA
=========================================================

Request Date

Approval Date

Processing Time

=========================================================
COMPLIANCE SLA
=========================================================

Document Submission Date

Approval Date

Completion Time

=========================================================
PROJECT SLA
=========================================================

Planned Completion

Actual Completion

Delay Analysis

=========================================================
SLA STATUS
=========================================================

Within SLA

At Risk

Breached

=========================================================
40. EXPORT MANAGEMENT
=========================================================

Purpose:

Standardize exports across all modules.

=========================================================
SUPPORTED EXPORTS
=========================================================

PDF

Excel

CSV

Print

=========================================================
EXPORTABLE MODULES
=========================================================

Users

Tasks

KPIs

Leads

Compliance

Stock

Payments

Projects

Reports

=========================================================
41. SECURITY FRAMEWORK
=========================================================

Purpose:

Protect organizational data and
ensure system security.

=========================================================
AUTHENTICATION
=========================================================

JWT Authentication

Role Based Access Control

Secure Password Storage

=========================================================
PASSWORD POLICY
=========================================================

Minimum 8 Characters

Uppercase Required

Lowercase Required

Number Required

Special Character Required

=========================================================
SESSION MANAGEMENT
=========================================================

Automatic Session Timeout

Concurrent Session Tracking

Logout From All Devices

=========================================================
SECURITY LOGGING
=========================================================

Login History

Failed Login Attempts

Password Changes

Role Changes

Permission Changes

=========================================================
AUDIT REQUIREMENTS
=========================================================

Every critical action must be logged.

Examples:

User Creation

Task Assignment

KPI Update

Payment Approval

Stock Update

Agreement Renewal

=========================================================
42. VERSION MANAGEMENT
=========================================================

Document Version: 1.1

Status: Planning Completed

Next Documents:

DATABASE.md

API.md

UI_UX.md

PERMISSIONS.md

WORKFLOWS.md

KPI_LIBRARY.md

README.md

=========================================================
END OF VERSION 1.1 ADDITIONS
=========================================================
