-- Exports every art/foes/*.aseprite to img/foes/*.png and rewrites js/foes_data.js.
-- Run export-sprites.bat after editing. Tags are the animation names; frame durations become the game's timing.
local root=app.params.root
local dir=app.fs.joinPath(root,"art","foes")
local names={}
for _,f in ipairs(app.fs.listFiles(dir)) do if app.fs.fileExtension(f)=="aseprite" then names[#names+1]=app.fs.fileTitle(f) end end
table.sort(names)
local out={"// Made by export-sprites.bat from art/foes/*.aseprite. Do not edit by hand.\n// Each frame: [ticks, sheet x, sheet y, width, height, left of feet, above feet]\n'use strict';\nconst FOE_DATA={"}
for _,n in ipairs(names) do
  local spr=app.open(app.fs.joinPath(dir,n..".aseprite"))
  local px,py=100,138
  for _,s in ipairs(spr.slices) do if s.name=="feet" and s.pivot then px=s.bounds.x+s.pivot.x; py=s.bounds.y+s.pivot.y end end
  local fr,x,y,rowh,W={},1,1,0,640
  for i=1,#spr.frames do
    local im=Image(spr.width,spr.height,ColorMode.RGB); im:drawSprite(spr,i)
    local b=im:shrinkBounds(); if b.width<1 then b=Rectangle(px,py,1,1) end
    if x+b.width+1>W then x=1; y=y+rowh+1; rowh=0 end
    fr[i]={im=Image(im,b),b=b,x=x,y=y}; x=x+b.width+1; rowh=math.max(rowh,b.height)
  end
  local sheet=Image(W,y+rowh+1,ColorMode.RGB)
  for i=1,#fr do sheet:drawImage(fr[i].im,Point(fr[i].x,fr[i].y)) end
  sheet:saveAs(app.fs.joinPath(root,"img","foes",n..".png"))
  out[#out+1]=" "..n..":{"
  for _,t in ipairs(spr.tags) do
    local a={}
    for i=t.fromFrame.frameNumber,t.toFrame.frameNumber do local q=fr[i]
      a[#a+1]=string.format("[%d,%d,%d,%d,%d,%d,%d]",math.max(1,math.floor(spr.frames[i].duration*60+.5)),q.x,q.y,q.b.width,q.b.height,px-q.b.x,py-q.b.y) end
    out[#out+1]="  "..t.name..":["..table.concat(a,",").."],"
  end
  out[#out+1]=" },"
  print(n..": "..#spr.frames.." frames"); spr:close()
end
out[#out+1]="};\n"
local f=io.open(app.fs.joinPath(root,"js","foes_data.js"),"w"); f:write(table.concat(out,"\n")); f:close()
