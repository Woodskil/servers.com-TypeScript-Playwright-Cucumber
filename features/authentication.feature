Feature: Authentication

  @authentication @login @negative
  Scenario: Login fails with invalid credentials
    Given I am on the login page
    When I enter invalid credentials
    And I click sign in button
    Then I should see a login error

  @authentication @login
  Scenario: Successful login
    Given I am on the login page
    When I enter valid credentials
    And I click sign in button
    Then I should be logged in

  @authentication @logout
  Scenario: Logout
    Given I am logged in to the dashboard
    When I click on user menu button
    And I click logout
    Then I should be redirected to login page

