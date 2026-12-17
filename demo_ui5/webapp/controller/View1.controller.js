sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("com.archlynk.demoui5.controller.View1", {
        onInit: function () {
            var oModel = new JSONModel(
                ("https://ui5.sap.com/test-resources/sap/ui/documentation/sdk/countriesExtendedCollection.json"));
                this.getView().setModel(oModel);
        },
        onpress: function () {
            alert("Welcome");
        }
    });
});