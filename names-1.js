/* display-name overrides for products whose catalog name reads like a supplier line */
(function(){
  var R={
    "a148":"Kisonli Q41 Speaker",
    "a046":"Fantech X7 Blast Gaming Mouse"
  };
  var C=window.DEMO_CATALOG;
  if(!C) return;
  var arr=Array.isArray(C)?C:(C.products||[]);
  arr.forEach(function(p){ if(p&&R[p.id]) p.name=R[p.id]; });
})();
