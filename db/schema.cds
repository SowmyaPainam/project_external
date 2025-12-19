namespace db;
// using { ZAPI_SALES_ORDER_SRVSampleService.A_SalesOrder } from '../srv/ZAPI_SALES_ORDER_SRV';
using { ZAPI_SALES_ORDER_SRVSampleService } from '../srv/ZAPI_SALES_ORDER_SRV';


entity MySalesOrder{
    key sid : Integer;
    SalesOrderType : String;
    CustomerID     : String(20);
    CustomerName   : String(100);

    OrderDate      : Date;
    DeliveryDate   : Date;

    Currency       : String(3);
    TotalAmount    : Decimal(15,2);

    Status         : String(20); 
    external : Association to ZAPI_SALES_ORDER_SRVSampleService.A_SalesOrder on external.SalesOrder = sid;
            
}


