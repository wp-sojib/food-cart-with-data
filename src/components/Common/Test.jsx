import React, { useContext, useState } from "react";
import { StudetnContext } from "../../Context/StudentContext";

const Test = ({ setValue }) => {
  let [studentResult, setStudentREsutlt] = useState(3.6);

  let StudentData = useContext(StudetnContext);
  
  


  return <div className="grid grid-cols-4 gap-1">{StudentData.students.map(item=>{
    return <div className="text-center bg-amber-50 p-3">
        {item.name}
    </div>
  })}</div>;
};

export default Test;
