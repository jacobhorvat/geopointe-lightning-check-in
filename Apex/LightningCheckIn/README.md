# Lightning Check-In Component

A Salesforce Lightning Web Component that displays opportunity details when invoked from Geopointe actions. Features include:

- **Dynamic Record Display**: Shows opportunity information based on Account Record ID
- **Multi-Opportunity Navigation**: Navigate through multiple related opportunities with arrow buttons and keyboard shortcuts
- **AI Summary Section**: Displays AI-generated next steps and recommendations
- **Mobile-First Design**: Responsive design with touch gesture support
- **Sticky Footer**: Always-visible Check In button

## Features

- Opportunity data display with navigation controls
- AI-powered next steps summary
- Responsive design for mobile and desktop
- Salesforce security and best practices
- Touch and keyboard navigation support

## Setup

1. Deploy the Lightning Web Component to your Salesforce org
2. Configure Geopointe action to pass Account Record ID
3. Add the component to relevant page layouts

## Files Structure

- `force-app/main/default/lwc/mapDataDisplay/` - Main LWC component
- `force-app/main/default/classes/OpportunityController.cls` - Apex controller
- `scripts/` - Utility scripts for development
- `config/` - Salesforce project configuration

## Development

This project uses:
- Lightning Web Components (LWC)
- Salesforce CLI
- ESLint for code quality
- Prettier for code formatting

## License

Private repository for Lightning Check-In component development.
