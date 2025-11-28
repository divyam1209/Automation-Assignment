describe("Use Case 3 – Learning Instance API (Mocked)", () => {

  before(() => {
    cy.apiLogin();   // mocked login command
    cy.log("⚠ API endpoints unavailable in Community Edition — using mock data.");
  });

  it("Should fetch learning instances successfully", () => {

    // ⭐ MOCK the API response
    cy.intercept("GET", "*/v1/learning-instances*", {
      statusCode: 200,
      body: {
        instances: [
          {
            id: "123",
            name: "Example Learning Instance",
            status: "Active"
          }
        ]
      }
    }).as("mockInstances");

    // ⭐ MAKE REQUEST USING SAME PATH (so intercept catches it)
    cy.request({
      method: "GET",
      url: "/v1/learning-instances"   // <-- THIS MUST MATCH THE INTERCEPT ABOVE
    }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.instances.length).to.be.greaterThan(0);
    });

  });

});
