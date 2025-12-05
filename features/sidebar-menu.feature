Feature: Sidebar navigation

  Background:
    Given I am logged in to the dashboard

  @sidebar
  Scenario: Sidebar menu displays all available sections and items
    Then all sidebar menu items should be visible and clickable

  @sidebar
  Scenario Outline: User can navigate to a page via sidebar sub items
    When I click on the "<section>" sidebar sub item "<item>"
    Then the page URL should contain "<pathFragment>"

    Examples:
      | section        | item             | pathFragment         |
      | Cloud Servers  | Create & Manage  | cloud-computing      |
      | Billing        | Invoices         | billing/invoices     |

  @sidebar
  Scenario: User can open a direct sidebar link
    When I click on the "Cloud Storage" sidebar link
    Then the page URL should contain "cloud-storage"

  @sidebar
  Scenario: Sidebar can be collapsed and expanded
    When I collapse the sidebar menu
    Then the sidebar width should decrease
    When I expand the sidebar menu
    Then the sidebar width should be close to the original

