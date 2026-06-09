Feature: Verify Login

  Background:
    Given I navigate to SauceDemo website


  Scenario: Verify user is able to login with valid credentials

    And I enter valid username
    And I enter valid password
    When I click on the login button
    Then user should see homepage
    


  Scenario: Verify locked user is not able to login

    And I enter locked username
    And I enter valid password
    When I click on the login button
    Then locked user error message should be displayed


  Scenario: Verify problem user is able to login successfully

    And I enter problem username
    And I enter valid password
    When I click on the login button
    Then user should see homepage


  Scenario: Verify performance glitch user is able to login successfully

    And I enter performance glitch username
    And I enter valid password
    When I click on the login button
    Then user should see homepage


  Scenario: Verify error user is able to login successfully

    And I enter error username
    And I enter valid password
    When I click on the login button
    Then user should see homepage


  Scenario: Verify visual user is able to login successfully

    And I enter visual username
    And I enter valid password
    When I click on the login button
    Then user should see homepage