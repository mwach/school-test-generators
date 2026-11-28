#!/bin/bash
# Użycie: tools/sprawdz_test_interaktywny.sh <test_interaktywny.html>
# Fills every field with the answer from TASKS, finishes the test in headless Chrome and prints the score
# plus any console errors (e.g. "Niezgodna punktacja"). Expect "WYNIK: 100/100 pkt." and no errors.
set -e
SRC="$1"
DIR="${TMPDIR:-/tmp}"
OUT="$DIR/_check_$(basename "$SRC")"
INJ='<script>
(function(){
  const errs=[]; const oe=console.error; console.error=function(){errs.push([...arguments].join(" ")); oe.apply(console,arguments);};
  try {
  let fi=0;
  realTasks.forEach(t=>t.parts.forEach(p=>{
    const set=(f,v,type)=>{ const n=f.node;
      if(type==="select"){ n.querySelector("select").value=String(v); }
      else if(type==="multi"){ n.querySelectorAll("input").forEach((x,i)=>{x.checked=v.includes(i);}); }
      else { n.querySelectorAll("input")[v].checked=true; } };
    if(p.t==="radio") set(fields[fi++],p.a,"radio");
    else if(p.t==="tf") set(fields[fi++],p.a?0:1,"select");
    else if(p.t==="select") set(fields[fi++],p.a,"select");
    else if(p.t==="multi") set(fields[fi++],p.a,"multi");
    else if(p.t==="gaptext") p.gaps.forEach(g=>set(fields[fi++],g.a,"radio"));
  }));
  const missing=fields.filter(f=>!f.answered()).length;
  finish();
  document.title="WYNIK: "+document.getElementById("timer").textContent+" | pola="+fields.length+" brak="+missing+" | P/L="+realTasks.filter(t=>t.area==="P").reduce((s,t)=>s+t.pts,0)+"/"+realTasks.filter(t=>t.area==="L").reduce((s,t)=>s+t.pts,0)+" | zadan="+realTasks.length+" | BLEDY: "+(errs.join(" ; ")||"brak");
  } catch(e){ document.title="WYJATEK: "+e; }
})();
</script></body>'
python3 - "$SRC" "$OUT" "$INJ" <<'EOF'
import sys
s=open(sys.argv[1],encoding="utf-8").read()
i=s.rfind("</body>")
open(sys.argv[2],"w",encoding="utf-8").write(s[:i]+sys.argv[3]+s[i+7:])
EOF
'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' --headless --disable-gpu --virtual-time-budget=3000 \
  --dump-dom "file://$OUT" 2>/dev/null | grep -o '<title>[^<]*</title>'
rm -f "$OUT"
