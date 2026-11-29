"use strict";
(() => {
  const before = [
    {id:"001", status:"open", amount:"20"},
    {id:"002", status:"open", amount:"30"},
    {id:"003", status:"closed", amount:"40"}
  ];
  const after = [
    {id:"003", status:"closed", amount:"40"},
    {id:"001", status:"closed", amount:"20"},
    {id:"004", status:"open", amount:"50"}
  ];
  const output=document.getElementById("example-output");
  const buttons={before:document.getElementById("show-before"),after:document.getElementById("show-after"),report:document.getElementById("show-report")};
  const esc=(s)=>String(s).replace(/[&<>"']/g,(c)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function table(rows, showStatus=false){
    const header="<thead><tr>"+(showStatus?"<th scope='col'>Result</th>":"")+"<th scope='col'>ID</th><th scope='col'>Status</th><th scope='col'>Amount</th></tr></thead>";
    const body=rows.map(r=>"<tr>"+(showStatus?"<td><strong>"+esc(r.change)+"</strong></td>":"")+"<td><code>"+esc(r.id)+"</code></td><td>"+esc(r.status)+"</td><td>"+esc(r.amount)+"</td></tr>").join("");
    return "<div class='audit-scroll'><table>"+header+"<tbody>"+body+"</tbody></table></div>";
  }
  function report(){
    const base=new Map(before.map(r=>[r.id,r]));
    const current=new Map(after.map(r=>[r.id,r]));
    const changes=[];
    for(const r of before){
      if(!current.has(r.id))changes.push({...r,change:"REMOVED"});
      else{
        const s=current.get(r.id);
        changes.push({...s,change:r.status===s.status&&r.amount===s.amount?"UNCHANGED":"CHANGED"});
      }
    }
    for(const r of after)if(!base.has(r.id))changes.push({...r,change:"ADDED"});
    const counts={ADDED:0,REMOVED:0,CHANGED:0,UNCHANGED:0};
    for(const r of changes)counts[r.change]++;
    if(before.length!==counts.REMOVED+counts.CHANGED+counts.UNCHANGED||after.length!==counts.ADDED+counts.CHANGED+counts.UNCHANGED)throw new Error("Inconsistent example counts");
    return {changes,counts};
  }
  function render(mode){
    for(const [key,el] of Object.entries(buttons)){
      el.setAttribute("aria-pressed",String(key===mode));
      el.classList.toggle("secondary",key!==mode);
    }
    if(mode==="before")output.innerHTML="<h3>Before export · 3 rows</h3>"+table(before)+"<p>Original order: 001, 002, 003.</p>";
    else if(mode==="after")output.innerHTML="<h3>After export · 3 rows</h3>"+table(after)+"<p>Reordered rows: 003, 001, 004.</p>";
    else{
      const r=report();
      output.innerHTML="<h3>Key-based report</h3><p id='audit-summary'>Added: "+r.counts.ADDED+" · Removed: "+r.counts.REMOVED+" · Changed: "+r.counts.CHANGED+" · Unchanged: "+r.counts.UNCHANGED+"</p>"+table(r.changes,true)+"<p>Rows reconciled: old 3/3, new 3/3. Sorting alone is ignored.</p>";
    }
  }
  for(const mode of Object.keys(buttons))buttons[mode].addEventListener("click",()=>render(mode));
  render("report");
})();
