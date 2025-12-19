const cds = require('@sap/cds');
 
module.exports=cds.service.impl(function (){
    const {MySalesOrder} = this.entities
 
    this.on('Accept',async (req)=>{
        const {sid} = req.params[0];
 
        const query = await SELECT.one.from(MySalesOrder).where({sid});
        if(!query){
            req.error(404,'Did not find any SID')
        }
        if(query.Status=='New'||query.Status=='In Process'||query.Status=='Delivered'||query.Status=='Rejected'){
            await UPDATE(MySalesOrder)
            .set({Status: 'Approved'})
            .where({sid})
            }
 
        return SELECT.one.from('db.MySalesOrder').where({ sid });
    });
    this.on('Reject',async (req)=>{
        const {sid} = req.params[0];
 
        const query = await SELECT.one.from(MySalesOrder).where({sid});
        if(!query){
            req.error(404,'Did not find any SID')
        }
        if(query.Status=='New'||query.Status=='Process'||query.Status=='Delivered'||query.Status=='Approved'){
            await UPDATE(MySalesOrder)
            .set({Status: 'Rejected'})
            .where({sid})
            }
 
        return SELECT.one.from('db.MySalesOrder').where({sid });
    })
});
   
 
 