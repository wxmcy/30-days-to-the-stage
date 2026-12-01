const egg=(x,y,w,h,fill,extra='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+fill+'" '+extra+'/>';
export function athlete(stats,kit,skin='#df9669',active=-1){
 const [a,c,l]=stats.map(n=>Math.sqrt(n)*4+n*1.05);
 const muscle=(i,shape)=>'<g class="'+(active===i?'pump':'')+'">'+shape+'</g>';
 let legs='',arms='',pecs='';
 for(const s of [-1,1]){
 legs+=egg(s*(14+l*.24),146,10+l*.78,24+l*.19,skin)+egg(s*(17+l*.28),174,7+l*.53,17,skin)+egg(s*(18+l*.28),191,12+l*.28,4,kit);
 pecs+=egg(s*(12+c*.35),83,16+c*.83,13+c*.59,skin)+egg(s*(13+c*.38),78,8+c*.45,3+c*.12,'#ffffff42','stroke="none"');
 // Mirror a continuous flexed arm, with an elbow that travels outward as it grows.
 const elbow=58+a*.66, wrist=elbow-8, wristY=55-a*.50;
 const peakY=61-a*.82, inner=29-a*.55;
 arms+='<g transform="scale('+s+' 1)" stroke-linejoin="round">'+
 '<path fill="'+skin+'" d="M19 77 Q21 63 34 65 C'+(inner+3)+' 60 '+inner+' '+peakY+' '+(inner+13)+' '+peakY+' Q'+(elbow-14)+' '+(peakY-5)+' '+(elbow-8)+' 68 Q'+(elbow+1)+' 74 '+elbow+' 84 Q'+(elbow-4)+' 96 '+(elbow-19)+' 92 Q32 91 19 82 Z"/>'+
 '<path d="M'+(inner+9)+' '+(peakY+12)+' Q'+(inner+19)+' '+(peakY+2)+' '+(inner+29)+' '+(peakY+5)+'" stroke="#fff1c7" stroke-width="2" opacity=".65" fill="none"/>'+
 '<path fill="'+skin+'" d="M'+(elbow-9)+' 84 Q'+(elbow-15)+' 78 '+(wrist-4)+' '+(wristY+3)+' L'+(wrist+5)+' '+(wristY+1)+' Q'+(elbow+13)+' 70 '+(elbow+5)+' 84 Q'+elbow+' 92 '+(elbow-9)+' 84Z"/>'+
 '<g transform="translate('+wrist+' '+wristY+') rotate(-13)"><path fill="'+skin+'" d="M-4 4 L-10 -2 Q-13 -6 -9 -8 L-9 -12 Q-8 -16 -5 -14 Q-2 -18 1 -15 Q5 -17 7 -13 Q11 -13 10 -8 L8 0 L5 5Z"/><path d="M-8 -7l5 2 4 5M-5 -13l1 4m5 -5v4m5 -3v3" fill="none" stroke-width="1.1"/><path fill="'+kit+'" d="M-5 2L7 0l2 6-12 3Z"/></g></g>';
 }
 return '<g stroke="#623c34" stroke-width="1.4">'+muscle(2,legs)+egg(0,98,25,34,skin)+'<path d="M-23 117 Q0 123 23 117 L22 133 L0 142 L-22 133Z" fill="'+kit+'"/>'+egg(0,62,9,12,skin)+egg(0,42,15,19,skin)+'<path d="M-15 42 Q-22 17 0 19 Q20 16 15 37 L9 30 Q-1 35 -10 30Z" fill="#372c32"/><path d="M-8 41h4m8 0h4m-12 9q4 3 8 0" fill="none" stroke-width="2"/>'+muscle(1,pecs)+muscle(0,arms)+'</g>';
}
export const sign=(x,y,str,size=9)=>'<text x="'+x+'" y="'+y+'" fill="#fff7da" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="'+size+'">'+str+'</text>';
