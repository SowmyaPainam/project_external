using { db } from '../db/schema';
using ZAPI_SALES_ORDER_SRV from './external/ZAPI_SALES_ORDER_SRV.cds';



service salesorderservice {
       @restrict: [
        {
            grant: '*',
            to   : 'IsManager'
        },
        {
            grant: [
                'READ',
                'CREATE'
            ],
            to   : 'Employee'
        }
    ]
 
    entity MySalesOrder   as projection on db.MySalesOrder{*}
    
    
    actions{
        action Accept() returns MySalesOrder;
        action Reject() returns MySalesOrder;
    };
     entity A_SalesOrder as projection on ZAPI_SALES_ORDER_SRV.A_SalesOrder
    {        key SalesOrder, SalesOrderType, SalesOrganization, DistributionChannel, OrganizationDivision, SalesGroup   }    



}
