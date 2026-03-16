import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function TopicChart({ result }) {

  if(!result){
    return null;
  }

  // AI result से topics निकालना
  const topicLines = result
    .split("\n")
    .filter(line =>
      line.toLowerCase().includes("topic") ||
      line.includes(":")
    )
    .slice(0,6);

  const data = topicLines.map((line,index)=>{

    const topic = line.split(":")[0].trim();

    return {
      topic,
      weight: 6 - index
    }

  });

  return (

    <div style={{width:"100%",height:350}}>

      <h2 style={{color:"white",textAlign:"center"}}>
        Topic Frequency Chart
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="topic"/>
          <YAxis/>
          <Tooltip/>
          <Bar dataKey="weight" fill="#7c3aed"/>
        </BarChart>
      </ResponsiveContainer>

    </div>

  );
}