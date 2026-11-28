function inspectCsv(input){
 if(typeof input!=="string")throw Error("Expected CSV text.");
 if(input.length>10000000)throw Error("File exceeds supported size.");
 if(input.charCodeAt(0)===65279)input=input.slice(1);
 let field="",row=[],state=0,started=false,header=null,records=0,uneven=0,blanks=[];
 function push(){row.push(field);field="";state=0;if(row.length>500)throw Error("Too many columns (maximum 500).");}
 function finish(){if(started||row.length||field.length||state!==0)push();if(header===null){if(!row.length||row.some(x=>!x.trim())||new Set(row).size!==row.length)throw Error("Missing, blank or duplicate header.");header=row;blanks=Array(row.length).fill(0);}else{records++;if(records>100000)throw Error("Too many records (maximum 100,000).");if(row.length!==header.length)uneven++;else row.forEach((v,i)=>{if(!v.trim())blanks[i]++;});}row=[];field="";state=0;started=false;}
 for(let i=0;i<input.length;i++){const ch=input[i];if(state===2){if(ch==='"'){if(input[i+1]==='"'){field+='"';i++;}else state=3;}else field+=ch;continue;}if(ch==="\r"||ch==="\n"){if(ch==="\r"&&input[i+1]==="\n")i++;finish();continue;}if(ch===","){started=true;push();continue;}if(state===3)throw Error("Unexpected character after closing quote.");if(ch==='"'){if(state!==0)throw Error("Quote in unquoted field.");state=2;started=true;continue;}field+=ch;state=1;started=true;}
 if(state===2)throw Error("Unclosed quoted field.");if(started||row.length||field.length||state!==0)finish();if(header===null)throw Error("Missing header.");
 return {columns:header.length,data_records:records,inconsistent_width_records:uneven,matching_width_records:records-uneven,blank_values_by_column_position:blanks,structure_check:uneven?"review":"ok"};
}
function money(s){if(typeof s!=="string"||!/^(?:0|[1-9]\d{0,6})(?:\.\d{1,2})?$/.test(s.trim()))throw Error("Enter nonnegative amounts with up to two decimals.");const [a,b=""]=s.trim().split(".");const n=Number(a)*100+Number(b.padEnd(2,"0"));if(n>100000000)throw Error("Maximum amount is 1,000,000.");return n;}
function estimate(cost,price){if(!Number.isSafeInteger(cost)||!Number.isSafeInteger(price)||cost<0||price<=0||cost>100000000||price>100000000)throw Error("Selling price must be positive; amounts must not exceed 1,000,000.");return{profit:price-cost,margin:(price-cost)/price*100,markup:cost?(price-cost)/cost*100:null};}
const $=id=>document.getElementById(id);
function csvShow(s){try{$("csv-out").textContent=JSON.stringify(inspectCsv(s),null,2);}catch(e){$("csv-out").textContent=e.message;}}
$("csv-demo")?.addEventListener("click",()=>csvShow("id,name,amount\n001,Ada,20\n002,Sam,\n003,Kim,40\n004,Lee\n"));
$("csv-run")?.addEventListener("click",async()=>{const f=$("csv").files[0];if(!f){$("csv-out").textContent="Select a CSV file first.";return;}if(f.size>10000000){$("csv-out").textContent="File exceeds 10 MB.";return;}$("csv-run").disabled=true;$("csv-demo").disabled=true;try{csvShow(new TextDecoder("utf-8",{fatal:true}).decode(await f.arrayBuffer()));}catch(e){$("csv-out").textContent="Cannot read this file as UTF-8 CSV.";}finally{$("csv-run").disabled=false;$("csv-demo").disabled=false;}});
function calc(){try{const r=estimate(money($("cost").value),money($("price").value));$("margin-out").textContent="Gross profit: "+(r.profit/100).toFixed(2)+"\nGross margin: "+r.margin.toFixed(2)+"%\nMarkup: "+(r.markup===null?"Undefined (zero cost)":r.markup.toFixed(2)+"%");}catch(e){$("margin-out").textContent=e.message;}}
if($("margin-run")){$("margin-run").addEventListener("click",calc);calc();}
