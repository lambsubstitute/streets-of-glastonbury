-- Turns a vertical strip of painted frames into an .aseprite file with timed, tagged animations.
local P=app.params
local f=io.open(P.meta,"r"); local m=json.decode(f:read("a")); f:close()
local strip=Image{fromFile=P.strip}
local spr=Sprite(m.w,m.h,ColorMode.RGB)
local lay=spr.layers[1]; lay.name="art"
local seen,cols={},{}
for i=1,#m.ticks do
  if i>1 then spr:newEmptyFrame(i) end
  local im=Image(strip,Rectangle(0,(i-1)*m.h,m.w,m.h))
  local b=im:shrinkBounds()
  spr:newCel(lay,i,Image(im,b),Point(b.x,b.y))
  spr.frames[i].duration=m.ticks[i]/60
  for it in im:pixels() do local c=it(); if c~=0 and not seen[c] then seen[c]=true; cols[#cols+1]=c end end
end
for i=1,#m.tags do local t=m.tags[i]; local g=spr:newTag(t.from,t.to); g.name=t.name end
table.sort(cols,function(a,b) local A,B=Color(a),Color(b); local ga,gb=math.floor(A.hslHue/30),math.floor(B.hslHue/30); if ga~=gb then return ga<gb end; return A.hslLightness<B.hslLightness end)
local pal=Palette(math.min(#cols,255)+1); pal:setColor(0,Color{r=0,g=0,b=0,a=0})
for i=1,math.min(#cols,255) do pal:setColor(i,Color(cols[i])) end
spr:setPalette(pal)
local s=spr:newSlice(Rectangle(0,0,m.w,m.h)); s.name="feet"; s.pivot=Point(m.ax,m.ay)
spr:saveAs(P.out)
print(#cols.." colours")
