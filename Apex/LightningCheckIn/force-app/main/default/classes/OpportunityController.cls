public with sharing class OpportunityController {

    @AuraEnabled(cacheable=true)
    public static List<Opportunity> getOpportunitiesForAccount(String accountId) {
        if (String.isBlank(accountId)) {
            return new List<Opportunity>();
        }

        try {
            // Validate that the user can access the Account
            if (!Schema.sObjectType.Account.isAccessible()) {
                throw new AuraHandledException('Access to Account object is not permitted.');
            }

            // Validate that the user can access the Opportunity fields
            if (!Schema.sObjectType.Opportunity.isAccessible() ||
                !Schema.sObjectType.Opportunity.fields.Name.isAccessible() ||
                !Schema.sObjectType.Opportunity.fields.StageName.isAccessible() ||
                !Schema.sObjectType.Opportunity.fields.Amount.isAccessible() ||
                !Schema.sObjectType.Opportunity.fields.CloseDate.isAccessible() ||
                !Schema.sObjectType.Opportunity.fields.Probability.isAccessible() ||
                !Schema.sObjectType.Opportunity.fields.Type.isAccessible() ||
                !Schema.sObjectType.Account.fields.Name.isAccessible() ||
                !Schema.sObjectType.User.fields.Name.isAccessible()) {
                throw new AuraHandledException('Access to Opportunity, Account, or User fields is not permitted.');
            }

            List<Opportunity> opportunities = [
                SELECT Id, Name, StageName, Amount, CloseDate, Probability, Type, Account.Name, Owner.Name
                FROM Opportunity
                WHERE AccountId = :accountId
                ORDER BY CreatedDate DESC
            ];

            return opportunities;
        } catch (Exception e) {
            System.debug('Error fetching opportunities for account: ' + e.getMessage());
            throw new AuraHandledException('Error fetching opportunities: ' + e.getMessage());
        }
    }
}
