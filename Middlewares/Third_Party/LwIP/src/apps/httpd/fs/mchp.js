//var timeOutMS=5000; 
var timeOutMS=5000; 
var ajaxList=new Array();
function newAJAXCommand(url,container,repeat,data)
{
var newAjax=new Object();
var theTimer=new Date();
newAjax.url=url;
newAjax.container=container;
newAjax.repeat=repeat;
newAjax.ajaxReq=null;
if(window.XMLHttpRequest){
newAjax.ajaxReq=new XMLHttpRequest();
newAjax.ajaxReq.open((data==null)?"GET":"POST",newAjax.url,true);
newAjax.ajaxReq.send(data);
} else if(window.ActiveXObject){
newAjax.ajaxReq=new ActiveXObject("Microsoft.XMLHTTP");
if(newAjax.ajaxReq){
newAjax.ajaxReq.open((data==null)?"GET":"POST",newAjax.url,true);
newAjax.ajaxReq.send(data);
}
}
newAjax.lastCalled=theTimer.getTime();
ajaxList.push(newAjax);
}
function pollAJAX(){	
var curAjax=new Object();
var theTimer=new Date();
var elapsed;
for(i=ajaxList.length;i>0;i--){
curAjax=ajaxList.shift();
if(!curAjax)continue;
elapsed=theTimer.getTime()-curAjax.lastCalled;
if(curAjax.ajaxReq.readyState==4 && curAjax.ajaxReq.status==200){
if((typeof(curAjax.container)=='function')&&(curAjax.ajaxReq.responseXML!= null)){
curAjax.container(curAjax.ajaxReq.responseXML.documentElement);
} else if(typeof(curAjax.container)=='string'){
document.getElementById(curAjax.container).innerHTML=curAjax.ajaxReq.responseText;
}
curAjax.ajaxReq.abort();
curAjax.ajaxReq=null;
if(curAjax.repeat)
newAJAXCommand(curAjax.url,curAjax.container,curAjax.repeat);
continue;
}
if(elapsed>timeOutMS){
if(typeof(curAjax.container)=='function')
{curAjax.container(null);}
else
{
//alert("\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0430.\n\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043A \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0443 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E.")
alert("No Connection.");
}
curAjax.ajaxReq.abort();
curAjax.ajaxReq=null;
if(curAjax.repeat)
newAJAXCommand(curAjax.url,curAjax.container,curAjax.repeat);
continue;
}
ajaxList.push(curAjax);
}
setTimeout("pollAJAX()",500);
}
function getXMLValue(xmlData,field){
try {
if(xmlData.getElementsByTagName(field)[0].firstChild.nodeValue)
return xmlData.getElementsByTagName(field)[0].firstChild.nodeValue;
else return null;
} catch(err) {return null;}
}
setTimeout("pollAJAX()",500);