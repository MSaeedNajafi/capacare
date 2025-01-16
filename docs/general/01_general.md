# CapaCare Website Project Specification

## Project Overview

CapaCare, a non-profit organization, requires a new website to replace their current Wordpress implementation, which has become deprecated and is experiencing various failures. The organization operates without in-house developers, necessitating a solution that is both cost-effective (low to no cost) and requires minimal maintenance over the next 5 years.

## Project Contacts

The primary contacts for this project at CapaCare are:

- Emma Margrett (Primary Contact)
  - Email: emma.margrett@capacare.org
- Tom Versteege (Head of Dutch Chapter)
  - Email: tom.versteege@capacare.org

## UX Research and Documentation

The UX phase was led by Vasili Paspalas, who identified this project as an optimal opportunity for website optimization. Through multiple iterations and client meetings, the following documentation was produced:

### Documentation Overview

1. **Analytics Report**

   - A comprehensive summary of Google Analytics data from the existing website
   - Provides insights into current user behavior and website performance

2. **User Scenarios (capacare_userscenarios_v1)**

   - Detailed descriptions of current and anticipated user behaviors
   - Profiles of typical visitors and their needs
   - Foundation work for determining website navigation flow

3. **Flow Documentation (capacare_flow_v01)**

   - Detailed flowchart mapping user profile navigation paths
   - Note: This document is intended for internal use only, as its complexity might overwhelm the client

4. **Epics Documentation (Epics_v02)**
   - Derived from flow analysis and user scenarios
   - Contains broad descriptions of construction tasks
   - Requires further breakdown into specific user stories

## Development Approach

### Team Structure

Development support is being provided by Ordina, with the following considerations:

- Team composition will be dynamic, consisting of developers between client assignments
- Developers may transition in and out of the project as client work becomes available
- Immediate replacement of departing team members is essential for project continuity

### Technical Requirements

The development stack selection must meet the following criteria:

1. **Developer Accessibility**

   - High familiarity probability among potential team members
   - Minimal learning curve for new team members
   - Easy adoption process

2. **Cost and Maintenance**
   - Low implementation costs
   - Minimal maintenance requirements post-deployment
   - Content management capability for CapaCare staff through CMS

### Technical Specifications

1. **Language and Content**

   - Primary site language: English
   - Dependencies must be set to fixed versions upon completion

2. **Infrastructure Requirements**
   - No CDN usage permitted
   - Minimal SaaS implementation
   - Note: Sanity CMS has been identified as a potential solution, offering a "free forever" tier

## Additional Considerations

The selected technical solution should prioritize long-term stability and ease of maintenance, considering CapaCare's non-profit status and limited technical resources. The CMS implementation will be crucial for enabling the CapaCare team to manage content independently post-launch.
