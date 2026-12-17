// A closed six-face volume. Screen-space rotation never changes the selected record.
function createModel(front, back) {
  let node=document.querySelector('#view'), draw;
  function flat(){
    const replacement=node.cloneNode(false);
    node.replaceWith(replacement);node=replacement;
    node.dataset.renderer='flat';
    const ctx=node.getContext('2d');
    draw=(angle,tilt,zoom)=>{
      const w=node.width,h=node.height, scale=Math.min(w/960,h/1200)*zoom;
      ctx.clearRect(0,0,w,h);
      ctx.drawImage(Math.cos(angle)<0?back:front,(w-800*scale)/2,(h-1024*scale)/2,800*scale,1024*scale);
    };
  }
  try{
    const gl=node.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});
    if(!gl)throw Error('WebGL unavailable');
    const program=gl.createProgram();
    function attach(type,source){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,source);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER,`
      attribute vec3 pos;
      attribute vec2 uv;
      uniform vec4 state;
      varying vec2 tex;
      void main(){
        float a=state.x,b=state.y;
        vec3 p=vec3(pos.x*cos(a)+pos.z*sin(a),pos.y,pos.z*cos(a)-pos.x*sin(a));
        p.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.yz;
        gl_Position=vec4(p.xy*state.zw,-p.z*.3,1.-p.z*.24);
        tex=uv;
      }`);
    attach(gl.FRAGMENT_SHADER,`
      precision mediump float;
      uniform sampler2D img;
      uniform float angle;
      varying vec2 tex;
      void main(){
        vec3 rgb=texture2D(img,tex).rgb;
        float shine=max(0.,1.-abs(tex.x+.32*tex.y-.58-sin(angle)*1.7));
        gl_FragColor=vec4(rgb*(.91+.09*abs(cos(angle)))+.19*pow(shine,5.),1.);
      }`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Link failed');
    gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
    const vertices=[], textures=[];
    function face(pic,a,b,c,d){
      for(const [point,u,v] of [[a,0,0],[b,1,0],[c,1,1],[a,0,0],[c,1,1],[d,0,1]])vertices.push(...point,u,v);
      const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
      for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,pic);
      textures.push(t);
    }
    const x=800/1024,z=.076;
    const A=[-x,1,z],B=[x,1,z],C=[x,-1,z],D=[-x,-1,z];
    const E=[-x,1,-z],F=[x,1,-z],G=[x,-1,-z],H=[-x,-1,-z];
    const edge=canvas(96,512),c=edge.getContext('2d');
    for(let i=0;i<96;i++){c.fillStyle=i%3?'#ffeac2':'#bd9767';c.fillRect(i,0,1,512)}
    face(front,A,B,C,D);face(back,F,E,H,G);face(edge,B,F,G,C);face(edge,E,A,D,H);
    face(edge,E,F,B,A);face(edge,D,C,G,H);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
    for(const [name,size,offset] of [['pos',3,0],['uv',2,12]]){
      const loc=gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,20,offset);
    }
    const state=gl.getUniformLocation(program,'state'), light=gl.getUniformLocation(program,'angle');
    draw=(angle,tilt,zoom)=>{
      const w=node.width,h=node.height,s=Math.min(w*1.02,h*.84)*zoom;
      gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform4f(state,angle,tilt,s/w,s/h);gl.uniform1f(light,angle);
      textures.forEach((t,i)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.drawArrays(gl.TRIANGLES,i*6,6)});
    };
    node.dataset.renderer='webgl';
    node.addEventListener('webglcontextlost',()=>{flat();paint()},{once:true});
  }catch{flat()}
  return (angle,tilt,zoom)=>{
    const dpr=Math.min(window.devicePixelRatio||1,2);
    const w=Math.round(node.clientWidth*dpr),h=Math.round(node.clientHeight*dpr);
    if(node.width!==w||node.height!==h){node.width=w;node.height=h}
    draw(angle,tilt,zoom);
  };
}
