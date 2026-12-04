Feature: DemoBlaze product catalog

  Scenario: View product categories and products
    Given user opens the DemoBlaze home page
    Then product categories should be visible
    And products should be displayed

  Scenario: Filter the product list by Phones
    Given user opens the DemoBlaze home page
    When user selects the Phones category
    Then products should be displayed
