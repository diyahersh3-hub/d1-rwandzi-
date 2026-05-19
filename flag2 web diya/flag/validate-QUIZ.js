function validate()
{
  
   var error = "";
   var result = 0;  
  
   // check name
    if(document.forms[0].UserInfo.value == "")
    {
      
      error += "Name field is required \n";
     document.getElementById("UserInfo").style.backgroundColor="yellow";
      
  
    }
    else
    {
       //if the answer is added then return background to white
        document.getElementById("UserInfo").style.backgroundColor=" white ";
        var name = document.forms[0].UserInfo.value;// put the name value in the name variable 
    }
    
    //----------------------------------------------------------------------
    //checking the qustion 1
    if(document.forms[0].Q1.value == "")
    {
      error += "Please answer the question 1 \n";
      document.getElementById("Q1").style.backgroundColor=" yellow ";
   }
    
    else
    {
      //if the answer is added then return background to white
      document.getElementById("Q1").style.backgroundColor=" white ";
      if(document.forms[0].Q1.value == "c")
      result = result + 1; 
      
    }
     //Check Q2
    var tick = 0;
    if(document.forms[0].Q2a.checked == false)
        tick++;
    if(document.forms[0].Q2b.checked == false)
        tick++;
    if(document.forms[0].Q2c.checked == false)
        tick++;
    if(document.forms[0].Q2d.checked == false)
        tick++;
        
    if(tick > 2 )
    {
      
        error += "choose at least two answer for the question 2\n";
        document.getElementById("Q2").style.backgroundColor=" yellow ";
    
    }
    else
    {  
     
    
       document.getElementById("Q2").style.backgroundColor=" white ";
       
      
       var node_list = document.forms[0].elements;
      
       for (var i = 0; i < node_list.length; i++) 
        {   
           var node = node_list[i];
             
            if (node.getAttribute('type') == 'checkbox') 
            {
                
                if(node_list[i].checked== true)
               {
                    var answer2 = new Array(node_list[i].id);
                  
    
                }
            }
        } 
       if(document.forms[0].Q2a.checked == true)
       result = result + 1;
     
        
       if(document.forms[0].Q2b.checked == true)
        
        result = result - 0.5;
        
       if(document.forms[0].Q2c.checked == true)
       
        result = result + 1;
        
       if(document.forms[0].Q2d.checked == true)
        
        result = result - 0.5;
       
    }
    
    //_____________________________
    //checking the qustion 3
    if((document.forms[0].Q3a.checked==false)&&
        (document.forms[0].Q3b.checked==false)&&
        (document.forms[0].Q3c.checked==false)&&
        (document.forms[0].Q3d.checked==false))
    {
error += "choose at least two answer for the question 2\n";

document.getElementById("Q3").style.backgroundColor=" yellow ";
}else 
{

    if(document.forms[0].Q3c.checked==true){
    document.getElementById("Q3").style.backgroundColor=" yellow";
result+=1;
}
}
        //____________________________
    //checking the qustion 4
if (document.forms[0].Q4.value == "") {

    error += "choose at least two answer for the question 4\n";
    document.getElementById("Q4").style.backgroundColor = "yellow";

} else {

    if (document.forms[0].Q4.value.toLowerCase() == "vexillology") {
        document.getElementById("Q4").style.backgroundColor = "white";
        result += 1;
    }


}

    //_____________________________
    document.forms[0].thisScore.value = result ;
    if (error =="") 
    {
       
     alert('Your score: ' + result+'  out of 5 \n The answers and score will be sent to the server'); 
      return true; 
     
    } else {
    alert(error);
    return false;
    }
   
}