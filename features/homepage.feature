Feature: DemoBlaze product catalog

  Scenario: View product categories and products
    Given user opens the DemoBlaze home page
    Then product categories should be visible
    And products should be displayed
