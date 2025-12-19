sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/MySalesOrderList",
	"project1/test/integration/pages/MySalesOrderObjectPage"
], function (JourneyRunner, MySalesOrderList, MySalesOrderObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onTheMySalesOrderList: MySalesOrderList,
			onTheMySalesOrderObjectPage: MySalesOrderObjectPage
        },
        async: true
    });

    return runner;
});

