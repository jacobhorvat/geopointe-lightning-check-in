import { LightningElement, api, track, wire } from 'lwc';
import getOpportunitiesForAccount from '@salesforce/apex/OpportunityController.getOpportunitiesForAccount';

// Opportunity fields
import OPPORTUNITY_NAME_FIELD from '@salesforce/schema/Opportunity.Name';
import OPPORTUNITY_STAGE_FIELD from '@salesforce/schema/Opportunity.StageName';
import OPPORTUNITY_AMOUNT_FIELD from '@salesforce/schema/Opportunity.Amount';
import OPPORTUNITY_CLOSE_DATE_FIELD from '@salesforce/schema/Opportunity.CloseDate';
import OPPORTUNITY_PROBABILITY_FIELD from '@salesforce/schema/Opportunity.Probability';
import OPPORTUNITY_TYPE_FIELD from '@salesforce/schema/Opportunity.Type';

export default class MapDataDisplay extends LightningElement {
    // Property that will be passed from Geopointe via URL parameters
    @api recordId;              // c__recordId - Account Record ID

    // Track component state
    @track opportunities = [];
    @track currentIndex = 0;
    @track isLoading = true;
    @track hasError = false;
    @track errorMessage = '';

    // Touch handling properties
    touchStartX;

    connectedCallback() {
        console.log('Opportunity Display Component Loaded');
        console.log('Account Record ID:', this.recordId);
        // Add keyboard event listener for arrow key navigation
        this.addEventListener('keydown', this.handleKeyDown.bind(this));

        // Add touch event listeners for better mobile support
        this.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
        this.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: true });
    }

    disconnectedCallback() {
        // Clean up event listeners
        this.removeEventListener('keydown', this.handleKeyDown.bind(this));
        this.removeEventListener('touchstart', this.handleTouchStart.bind(this));
        this.removeEventListener('touchend', this.handleTouchEnd.bind(this));
    }

    handleKeyDown(event) {
        // Only handle arrow key navigation when the component is focused
        if (this.hasMultipleOpportunities) {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                this.navigatePrevious();
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                this.navigateNext();
            }
        }
    }

    // Touch event handlers for mobile swipe navigation
    handleTouchStart(event) {
        if (this.hasMultipleOpportunities) {
            this.touchStartX = event.touches[0].clientX;
        }
    }

    handleTouchEnd(event) {
        if (this.hasMultipleOpportunities && this.touchStartX !== undefined) {
            const touchEndX = event.changedTouches[0].clientX;
            const deltaX = this.touchStartX - touchEndX;

            // Minimum swipe distance to trigger navigation
            const minSwipeDistance = 50;

            if (Math.abs(deltaX) > minSwipeDistance) {
                if (deltaX > 0) {
                    // Swipe left - next opportunity
                    this.navigateNext();
                } else {
                    // Swipe right - previous opportunity
                    this.navigatePrevious();
                }
            }

            this.touchStartX = undefined;
        }
    }

    // Wire method to get all opportunities related to the account
    @wire(getOpportunitiesForAccount, { accountId: '$recordId' })
    wiredOpportunities({ error, data }) {
        this.isLoading = false;

        if (data) {
            this.opportunities = data;
            this.hasError = false;
            this.currentIndex = 0; // Start with the first opportunity
            console.log('Opportunities loaded:', data);
        } else if (error) {
            this.hasError = true;
            this.errorMessage = error.body.message;
            console.error('Error loading opportunities:', error);
        }
    }

    // Navigation methods
    navigatePrevious() {
        if (this.opportunities.length > 0) {
            this.currentIndex = this.currentIndex === 0
                ? this.opportunities.length - 1
                : this.currentIndex - 1;
        }
    }

    navigateNext() {
        if (this.opportunities.length > 0) {
            this.currentIndex = this.currentIndex === this.opportunities.length - 1
                ? 0
                : this.currentIndex + 1;
        }
    }

    // Getter for current opportunity
    get currentOpportunity() {
        return this.opportunities.length > 0 ? this.opportunities[this.currentIndex] : null;
    }

    // Getter methods for opportunity fields
    get opportunityName() {
        return this.currentOpportunity ? this.currentOpportunity.Name : null;
    }

    get opportunityStage() {
        return this.currentOpportunity ? this.currentOpportunity.StageName : null;
    }

    get opportunityAmount() {
        return this.currentOpportunity ? this.currentOpportunity.Amount : null;
    }

    get opportunityCloseDate() {
        return this.currentOpportunity ? this.currentOpportunity.CloseDate : null;
    }

    get opportunityProbability() {
        return this.currentOpportunity ? this.currentOpportunity.Probability : null;
    }

    get opportunityType() {
        return this.currentOpportunity ? this.currentOpportunity.Type : null;
    }

    get accountName() {
        return this.currentOpportunity ? this.currentOpportunity.Account?.Name : null;
    }

    get opportunityOwner() {
        return this.currentOpportunity ? this.currentOpportunity.Owner?.Name : null;
    }

    get currentOpportunityId() {
        return this.currentOpportunity ? this.currentOpportunity.Id : null;
    }




    get hasOpportunity() {
        return this.opportunities.length > 0;
    }

    get hasMultipleOpportunities() {
        return this.opportunities.length > 1;
    }

    get displayTitle() {
        return this.opportunityName || 'Opportunity Details';
    }

    get opportunityCounter() {
        return this.hasOpportunity ? `${this.currentIndex + 1} of ${this.opportunities.length}` : '0 of 0';
    }

    get showNavigationArrows() {
        return this.hasMultipleOpportunities;
    }

    get isFirstOpportunity() {
        return this.currentIndex === 0;
    }

    get isLastOpportunity() {
        return this.currentIndex === this.opportunities.length - 1;
    }

    get formattedAmount() {
        if (this.opportunityAmount) {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(this.opportunityAmount);
        }
        return 'N/A';
    }

    get formattedCloseDate() {
        if (this.opportunityCloseDate) {
            return new Date(this.opportunityCloseDate).toLocaleDateString();
        }
        return 'N/A';
    }

    handleCheckIn(event) {
        console.log('Check In clicked');
        // Add check-in functionality here
    }

}
