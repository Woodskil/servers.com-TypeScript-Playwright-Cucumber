Feature: Account settings subscriptions

  Background:
    Given I am logged in to the account settings page

  @subscriptions @create
  Scenario: Create subscription contact with all fields
    When I create a subscription contact with all fields filled
    Then the contact info page should display the subscription contact data
    Then the subscription contact should be present in the table

  @subscriptions @edit @api-setup
  Scenario: Edit subscription contact
    When I Open contact info page for an existing subscription contact
    And I edit the subscription contact with new data
    Then the contact info page should display the subscription contact data
    Then the subscription contact should be present in the table

  @subscriptions @delete @api-setup
  Scenario: Delete subscription contact
    And I delete an existing subscription contact
    Then the subscription contact should not be present in the table

