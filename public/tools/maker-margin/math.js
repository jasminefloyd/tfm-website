(function(root){
  const logic = (x) => {
    const feeRate=(x.platform+x.payment)/100,target=x.target/100;
    const unitCost=x.materials+x.packaging+x.minutes*x.labor/60+x.other;
    const sellingFees=x.price*feeRate+x.fixed, profit=x.price-unitCost-x.shipping-sellingFees;
    const denominator=1-feeRate-target;
    const goalPrice=denominator>1e-10?Math.max(0.01,Math.ceil((unitCost+x.shipping+x.fixed)/denominator*100-1e-8)/100):null;
    return {unitCost,sellingFees,profit,margin:profit/x.price,goalPrice,target};
  };
  if(typeof module!=='undefined'&&module.exports)module.exports=logic;
  else root.calculateMaker=logic;
})(globalThis);
