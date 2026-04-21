sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"vehicleordermanagement/test/integration/pages/VehiclesList",
	"vehicleordermanagement/test/integration/pages/VehiclesObjectPage",
	"vehicleordermanagement/test/integration/pages/OrdersObjectPage"
], function (JourneyRunner, VehiclesList, VehiclesObjectPage, OrdersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('vehicleordermanagement') + '/test/flp.html#app-preview',
        pages: {
			onTheVehiclesList: VehiclesList,
			onTheVehiclesObjectPage: VehiclesObjectPage,
			onTheOrdersObjectPage: OrdersObjectPage
        },
        async: true
    });

    return runner;
});

