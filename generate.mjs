import {readFileSync,mkdirSync,writeFileSync} from "node:fs"
import assert from "node:assert/strict"
const read=f=>readFileSync(f,"utf8")
const json=f=>JSON.parse(read(f+".json"))
const names=json("token-names")
const foundation=json("foundations")
const primitive={},semantic={},component={},variants={}
const ref=k=>"var("+k+")"
const primitiveName=k=>"--tzen-primitive-"+k
const semanticName=k=>"--tzen-"+k
const valid=k=>assert(/^--tzen-[a-z0-9]+(-[a-z0-9]+)*$/.test(k),"Invalid Tzen token "+k)
for(const [k,v] of Object.entries(foundation.primitive))primitive[primitiveName(k)]=v
for(const [k,v] of Object.entries(foundation.semantic)){
 assert(Object.hasOwn(foundation.primitive,v),v)
 semantic[semanticName(k)]=ref(primitiveName(v))
}
const guide=json("motion-guide")
const motion={...guide}
for(const kind of ["duration","ease"]){
 motion[kind]=Object.fromEntries(Object.entries(guide[kind]).map(([id,usage])=>{
  const role=kind+"-"+id
  const value=primitive[primitiveName(foundation.semantic[role])]
  assert(value,"Missing motion token "+role)
  return [id,{token:semanticName(role),value,usage}]
 }))
}
const values={...json("forms"),"copy-button":json("motion")}
for(const id of ["button","button-group","toolbar","jump-link","checkbox","radio","toggle","toggle-group"])values[id]=json(id).tokens
for(const tokens of Object.values(values)){
 for(const [key,v] of Object.entries(tokens)){
 valid(key)
 assert(!Object.hasOwn(component,key),key)
 component[key]=v
 }
}
Object.assign(variants,json("button").variants)
function block(selector,props){
 return selector+" {\n"+Object.entries(props).map(([k,v])=>{valid(k);return "  "+k+": "+v+";"}).join("\n")+"\n}"
}
const styles=[
 '@import "@fontsource-variable/dm-sans/index.css";',
 ...[primitive,semantic,component].map(layer=>block(":root",layer)),
 read("src/button.css"),
 ...Object.entries(variants).map(([k,v])=>block('.tzen-button[data-look="'+k+'"]',v)),
 ...["button-group","motion","copy-button","jump-link","toolbar","forms","checkbox","toggle","toggle-group","action-cluster","switch"].map(id=>read("src/"+id+".css")),
 block(".tzen-radio",Object.fromEntries(Object.keys(names.radio).filter(k=>names.checkbox[k]).map(k=>[names.checkbox[k],ref(names.radio[k])]))),
 read("src/radio.css")
].join("\n")
const declared=new Set([...styles.matchAll(/(--[\w-]+)\s*:/g)].map(m=>m[1]))
for(const name of declared)valid(name)
for(const [,name] of styles.matchAll(/var\((--[\w-]+)/g))assert(declared.has(name),"Undefined "+name)
mkdirSync("dist",{recursive:true})
mkdirSync("public",{recursive:true})
for(const file of ["dist/styles.css","tzen.generated.css"])writeFileSync(file,styles)
writeFileSync("public/LICENSE.txt",read("LICENSE"))
writeFileSync("public/THIRD_PARTY_NOTICES.txt",read("THIRD_PARTY_NOTICES.txt"))
writeFileSync("public/motion.json",JSON.stringify(motion,null,2)+"\n")
writeFileSync("public/tokens.json",JSON.stringify({primitive,semantic,component,variants},null,2)+"\n")
writeFileSync("src/defaults.generated.ts","export const textareaRows = "+values.textarea[names.textarea.rows]+";\n")
